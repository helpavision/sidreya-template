import { useCallback, useEffect, useMemo, useState } from "react";
import { staticInvitationData } from "../data/invitation";
import {
  byRecent,
  normalizeInvitationContent,
  normalizeMessages,
} from "../lib/invitation-normalize";
import { supabasePublic } from "@/lib/supabase";
import type {
  GuestMessagePayload,
  InvitationContent,
  InvitationMessage,
  InvitationRow,
  RsvpPayload,
} from "../types/invitation";

export function useInvitationRuntime(publicSlug?: string) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [invitationId, setInvitationId] = useState<string | null>(null);
  const [content, setContent] = useState<InvitationContent>(staticInvitationData);

  const loadInvitation = useCallback(async () => {
    if (!supabasePublic) {
      setContent(staticInvitationData);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let query = supabasePublic
        .from("invitations")
        .select("id, title, public_slug, invitation_data, is_published, template_id")
        .eq("is_published", true)
        .limit(1);

      if (publicSlug) {
        query = query.eq("public_slug", publicSlug);
      }

      const { data, error: invitationError } = await query.maybeSingle();

      if (invitationError) {
        throw invitationError;
      }

      const invitationRow = (data ?? null) as InvitationRow | null;

      if (!invitationRow) {
        setContent(staticInvitationData);
        setInvitationId(null);
        setError(publicSlug ? "Invitation not found" : null);
        return;
      }

      setInvitationId(invitationRow.id);
      const normalized = normalizeInvitationContent(invitationRow.invitation_data);
      let guestMessages: InvitationMessage[] = [];

      const { data: messageRows, error: messagesError } = await supabasePublic
        .from("invitation_messages")
        .select("name, message, avatar_url, created_at")
        .eq("invitation_id", invitationRow.id)
        .eq("is_approved", true)
        .order("created_at", { ascending: false })
        .limit(20);

      if (messagesError) {
        console.warn("Unable to load invitation messages", messagesError.message);
      } else {
        guestMessages = normalizeMessages(messageRows);
      }

      setContent({
        ...normalized,
        messages: [...guestMessages, ...normalized.messages].sort(byRecent).map((message, index) => ({
          ...message,
          id: index + 1,
        })),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load invitation";
      setError(message);
      setInvitationId(null);
      setContent(staticInvitationData);
    } finally {
      setLoading(false);
    }
  }, [publicSlug]);

  useEffect(() => {
    void loadInvitation();
  }, [loadInvitation]);

  const submitRsvp = useCallback(
    async (payload: Omit<RsvpPayload, "invitation_id">) => {
      if (!supabasePublic || !invitationId) {
        return { ok: false, error: "Database is not configured" };
      }

      const { error: insertError } = await supabasePublic.from("rsvps").insert({
        invitation_id: invitationId,
        name: payload.name,
        attending: payload.attending,
        guests_count: payload.guests_count,
        message: payload.message,
      });

      if (insertError) {
        return { ok: false, error: insertError.message };
      }

      return { ok: true, error: null };
    },
    [invitationId],
  );

  const submitGuestMessage = useCallback(
    async (payload: Omit<GuestMessagePayload, "invitation_id">) => {
      if (!supabasePublic || !invitationId) {
        return { ok: false, error: "Database is not configured" };
      }

      const { data, error: insertError } = await supabasePublic
        .from("invitation_messages")
        .insert({
          invitation_id: invitationId,
          name: payload.name,
          message: payload.message,
          avatar_url: payload.avatar_url ?? null,
          is_approved: true,
        })
        .select("name, message, avatar_url, created_at")
        .single();

      if (insertError) {
        return { ok: false, error: insertError.message };
      }

      const created = normalizeMessages([data])[0];

      if (created) {
        setContent((prev) => ({
          ...prev,
          messages: [created, ...prev.messages].sort(byRecent).map((message, index) => ({
            ...message,
            id: index + 1,
          })),
        }));
      }

      return { ok: true, error: null };
    },
    [invitationId],
  );

  return useMemo(
    () => ({
      loading,
      error,
      content,
      invitationId,
      reload: loadInvitation,
      submitRsvp,
      submitGuestMessage,
      usingDatabase: Boolean(supabasePublic),
    }),
    [content, error, invitationId, loadInvitation, loading, submitGuestMessage, submitRsvp],
  );
}

