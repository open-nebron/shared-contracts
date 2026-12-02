import { z } from 'zod';

export const AuthUserRegisteredSchema = z
  .object({
    userId: z.string(),
    email: z.string().email(),
    createdAt: z.string().datetime(),
  })
  .strict();
export type AuthUserRegistered = z.infer<typeof AuthUserRegisteredSchema>;

export const AuthSessionRevokedSchema = z
  .object({
    userId: z.string(),
    sessionId: z.string(),
    reason: z.enum(['logout', 'expired', 'reuse_detected', 'admin']),
  })
  .strict();
export type AuthSessionRevoked = z.infer<typeof AuthSessionRevokedSchema>;

export const CoreProfileUpdatedSchema = z
  .object({
    userId: z.string(),
    username: z.string().optional(),
    name: z.string().nullable().optional(),
    avatarUrl: z.string().nullable().optional(),
    verified: z.boolean().optional(),
    updatedAt: z.string().datetime(),
  })
  .strict();
export type CoreProfileUpdated = z.infer<typeof CoreProfileUpdatedSchema>;

export const VoiceCallRingingSchema = z
  .object({
    callId: z.string(),
    callerId: z.string(),
    calleeId: z.string(),
    roomName: z.string(),
    startedAt: z.string().datetime(),
  })
  .strict();
export type VoiceCallRinging = z.infer<typeof VoiceCallRingingSchema>;

export const VoiceCallAcceptedSchema = z
  .object({
    callId: z.string(),
    callerId: z.string(),
    calleeId: z.string(),
    acceptedAt: z.string().datetime(),
  })
  .strict();
export type VoiceCallAccepted = z.infer<typeof VoiceCallAcceptedSchema>;

export const VoiceCallRejectedSchema = z
  .object({
    callId: z.string(),
    callerId: z.string(),
    calleeId: z.string(),
    rejectedBy: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallRejected = z.infer<typeof VoiceCallRejectedSchema>;

export const VoiceCallEndedSchema = z
  .object({
    callId: z.string(),
    callerId: z.string().nullable().optional(),
    calleeId: z.string().nullable().optional(),
    conversationId: z.string().nullable().optional(),
    endedBy: z.string().nullable(),
    reason: z.enum([
      'hangup',
      'reject',
      'missed',
      'cancelled',
      'error',
      'livekit_closed',
      'host_ended',
      'all_left',
    ]),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallEnded = z.infer<typeof VoiceCallEndedSchema>;

export const VoiceCallMissedSchema = z
  .object({
    callId: z.string(),
    callerId: z.string(),
    calleeId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallMissed = z.infer<typeof VoiceCallMissedSchema>;

export const VoiceCallCancelledSchema = z
  .object({
    callId: z.string(),
    callerId: z.string(),
    calleeId: z.string(),
    cancelledBy: z.string().optional(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallCancelled = z.infer<typeof VoiceCallCancelledSchema>;

export const RelationshipMuteSchema = z
  .object({
    calls: z.boolean(),
    messages: z.boolean(),
    until: z.string().datetime().nullable(),
  })
  .strict();
export type RelationshipMute = z.infer<typeof RelationshipMuteSchema>;

export const CoreRelationshipBlockedSchema = z
  .object({
    fromUserId: z.string(),
    toUserId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreRelationshipBlocked = z.infer<typeof CoreRelationshipBlockedSchema>;

export const CoreRelationshipUnblockedSchema = z
  .object({
    fromUserId: z.string(),
    toUserId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreRelationshipUnblocked = z.infer<typeof CoreRelationshipUnblockedSchema>;

export const CoreRelationshipMutedSchema = z
  .object({
    fromUserId: z.string(),
    toUserId: z.string(),
    mute: RelationshipMuteSchema,
    at: z.string().datetime(),
  })
  .strict();
export type CoreRelationshipMuted = z.infer<typeof CoreRelationshipMutedSchema>;

export const CoreRelationshipUnmutedSchema = z
  .object({
    fromUserId: z.string(),
    toUserId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreRelationshipUnmuted = z.infer<typeof CoreRelationshipUnmutedSchema>;

export const CoreUserFollowedSchema = z
  .object({
    followerId: z.string(),
    followingId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserFollowed = z.infer<typeof CoreUserFollowedSchema>;

export const CoreUserUnfollowedSchema = z
  .object({
    followerId: z.string(),
    followingId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserUnfollowed = z.infer<typeof CoreUserUnfollowedSchema>;

export const CorePostCreatedSchema = z
  .object({
    postId: z.string(),
    authorId: z.string(),
    body: z.string(),
    hasImage: z.boolean(),
    createdAt: z.string().datetime(),
  })
  .strict();
export type CorePostCreated = z.infer<typeof CorePostCreatedSchema>;

export const CorePostDeletedSchema = z
  .object({
    postId: z.string(),
    authorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostDeleted = z.infer<typeof CorePostDeletedSchema>;

export const CorePostLikedSchema = z
  .object({
    postId: z.string(),
    authorId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostLiked = z.infer<typeof CorePostLikedSchema>;

export const CorePostUnlikedSchema = z
  .object({
    postId: z.string(),
    authorId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostUnliked = z.infer<typeof CorePostUnlikedSchema>;

export const CoreCommentCreatedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    commentAuthorId: z.string(),
    postAuthorId: z.string(),
    body: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentCreated = z.infer<typeof CoreCommentCreatedSchema>;

export const CoreCommentDeletedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    commentAuthorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentDeleted = z.infer<typeof CoreCommentDeletedSchema>;

export const CoreCommentRepliedSchema = z
  .object({
    commentId: z.string(),
    parentCommentId: z.string(),
    postId: z.string(),
    commentAuthorId: z.string(),
    parentAuthorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentReplied = z.infer<typeof CoreCommentRepliedSchema>;

export const CoreCommentLikedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    userId: z.string(),
    commentAuthorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentLiked = z.infer<typeof CoreCommentLikedSchema>;

export const CoreCommentUnlikedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    userId: z.string(),
    commentAuthorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentUnliked = z.infer<typeof CoreCommentUnlikedSchema>;

export const CoreCommentUpdatedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    body: z.string(),
    editedAt: z.string().datetime(),
  })
  .strict();
export type CoreCommentUpdated = z.infer<typeof CoreCommentUpdatedSchema>;

export const CoreCommentPinnedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentPinned = z.infer<typeof CoreCommentPinnedSchema>;

export const CoreCommentUnpinnedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentUnpinned = z.infer<typeof CoreCommentUnpinnedSchema>;

export const CoreCommentReactionAddedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    emoji: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentReactionAdded = z.infer<typeof CoreCommentReactionAddedSchema>;

export const CoreCommentReactionRemovedSchema = z
  .object({
    commentId: z.string(),
    postId: z.string(),
    emoji: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentReactionRemoved = z.infer<typeof CoreCommentReactionRemovedSchema>;

export const CoreUserMentionedSchema = z
  .object({
    userId: z.string(),
    byUserId: z.string(),
    contentType: z.enum(['post', 'comment', 'reel']),
    contentId: z.string(),
    context: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserMentioned = z.infer<typeof CoreUserMentionedSchema>;

export const CoreHashtagCreatedSchema = z
  .object({
    tag: z.string(),
    postId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreHashtagCreated = z.infer<typeof CoreHashtagCreatedSchema>;

export const CorePostSavedSchema = z
  .object({
    postId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostSaved = z.infer<typeof CorePostSavedSchema>;

export const CorePostUnsavedSchema = z
  .object({
    postId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostUnsaved = z.infer<typeof CorePostUnsavedSchema>;

export const CoreReelSavedSchema = z
  .object({
    reelId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelSaved = z.infer<typeof CoreReelSavedSchema>;

export const CoreReelUnsavedSchema = z
  .object({
    reelId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelUnsaved = z.infer<typeof CoreReelUnsavedSchema>;

export const CoreCommentSavedSchema = z
  .object({
    commentId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentSaved = z.infer<typeof CoreCommentSavedSchema>;

export const CoreCommentUnsavedSchema = z
  .object({
    commentId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreCommentUnsaved = z.infer<typeof CoreCommentUnsavedSchema>;

export const CoreContentSharedSchema = z
  .object({
    contentType: z.enum(['post', 'reel', 'comment']),
    contentId: z.string(),
    byUserId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreContentShared = z.infer<typeof CoreContentSharedSchema>;

export const CorePostEditedSchema = z
  .object({
    postId: z.string(),
    authorId: z.string(),
    body: z.string(),
    hasImage: z.boolean(),
    at: z.string().datetime(),
  })
  .strict();
export type CorePostEdited = z.infer<typeof CorePostEditedSchema>;

export const CorePostUpdatedSchema = z
  .object({
    postId: z.string(),
    body: z.string(),
    hashtags: z.array(z.string()),
    editedAt: z.string().datetime(),
  })
  .strict();
export type CorePostUpdated = z.infer<typeof CorePostUpdatedSchema>;

export const CoreReportCreatedSchema = z
  .object({
    reportId: z.string(),
    reporterId: z.string(),
    targetType: z.enum(['user', 'post', 'comment', 'message']),
    targetId: z.string(),
    reason: z.enum(['spam', 'harassment', 'hate', 'sexual', 'violence', 'self_harm', 'impersonation', 'other']),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReportCreated = z.infer<typeof CoreReportCreatedSchema>;

export const CoreReportResolvedSchema = z
  .object({
    reportId: z.string(),
    resolvedBy: z.string(),
    action: z.enum(['dismiss', 'delete_post', 'delete_comment', 'delete_message', 'ban_user', 'warn_user']),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReportResolved = z.infer<typeof CoreReportResolvedSchema>;

export const CoreUserBannedSchema = z
  .object({
    userId: z.string(),
    bannedBy: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserBanned = z.infer<typeof CoreUserBannedSchema>;

export const CoreUserUnbannedSchema = z
  .object({
    userId: z.string(),
    unbannedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserUnbanned = z.infer<typeof CoreUserUnbannedSchema>;

export const ChatConversationCreatedSchema = z
  .object({
    conversationId: z.string(),
    kind: z.literal('group'),
    name: z.string(),
    ownerId: z.string(),
    memberIds: z.array(z.string()),
    createdAt: z.string().datetime(),
  })
  .strict();
export type ChatConversationCreated = z.infer<typeof ChatConversationCreatedSchema>;

export const ChatConversationMemberAddedSchema = z
  .object({
    conversationId: z.string(),
    addedBy: z.string(),
    userIds: z.array(z.string()),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationMemberAdded = z.infer<typeof ChatConversationMemberAddedSchema>;

export const ChatConversationMemberRemovedSchema = z
  .object({
    conversationId: z.string(),
    removedBy: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
    newOwnerId: z.string().optional(),
  })
  .strict();
export type ChatConversationMemberRemoved = z.infer<typeof ChatConversationMemberRemovedSchema>;

export const ChatConversationRenamedSchema = z
  .object({
    conversationId: z.string(),
    renamedBy: z.string(),
    newName: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationRenamed = z.infer<typeof ChatConversationRenamedSchema>;

export const ChatConversationDeletedSchema = z
  .object({
    conversationId: z.string(),
    deletedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationDeleted = z.infer<typeof ChatConversationDeletedSchema>;

export const ChatConversationRequestAcceptedSchema = z
  .object({
    conversationId: z.string(),
    acceptedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationRequestAccepted = z.infer<typeof ChatConversationRequestAcceptedSchema>;

export const ChatConversationRequestRejectedSchema = z
  .object({
    conversationId: z.string(),
    rejectedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationRequestRejected = z.infer<typeof ChatConversationRequestRejectedSchema>;

export const ChatConversationRequestExpiredSchema = z
  .object({
    conversationId: z.string(),
    expiredAt: z.string().datetime(),
  })
  .strict();
export type ChatConversationRequestExpired = z.infer<typeof ChatConversationRequestExpiredSchema>;

export const ChatMessageEditedSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    senderId: z.string(),
    body: z.string(),
    editedAt: z.string().datetime(),
  })
  .strict();
export type ChatMessageEdited = z.infer<typeof ChatMessageEditedSchema>;

export const ChatMessageStarredSchema = z
  .object({
    userId: z.string(),
    conversationId: z.string(),
    messageId: z.string(),
    starredAt: z.string().datetime(),
  })
  .strict();
export type ChatMessageStarred = z.infer<typeof ChatMessageStarredSchema>;

export const ChatMessageUnstarredSchema = z
  .object({
    userId: z.string(),
    conversationId: z.string(),
    messageId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatMessageUnstarred = z.infer<typeof ChatMessageUnstarredSchema>;

export const ChatMessageReactionAddedSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    emoji: z.string(),
    userId: z.string(),
    createdAt: z.string().datetime(),
  })
  .strict();
export type ChatMessageReactionAdded = z.infer<typeof ChatMessageReactionAddedSchema>;

export const ChatMessageReactionRemovedSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    emoji: z.string(),
    userId: z.string(),
  })
  .strict();
export type ChatMessageReactionRemoved = z.infer<typeof ChatMessageReactionRemovedSchema>;

export const ChatConversationRoleChangedSchema = z
  .object({
    conversationId: z.string(),
    userId: z.string(),
    oldRole: z.enum(['owner', 'admin', 'member']),
    newRole: z.enum(['owner', 'admin', 'member']),
    changedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationRoleChanged = z.infer<typeof ChatConversationRoleChangedSchema>;

export const ChatConversationInviteCreatedSchema = z
  .object({
    conversationId: z.string(),
    code: z.string(),
    createdBy: z.string(),
    expiresAt: z.string().datetime().nullable().optional(),
    maxUses: z.number().int().nullable().optional(),
  })
  .strict();
export type ChatConversationInviteCreated = z.infer<typeof ChatConversationInviteCreatedSchema>;

export const ChatConversationMemberJoinedSchema = z
  .object({
    conversationId: z.string(),
    userId: z.string(),
    joinedVia: z.literal('invite'),
    code: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatConversationMemberJoined = z.infer<typeof ChatConversationMemberJoinedSchema>;

export const VoiceCallGroupStartedSchema = z
  .object({
    callId: z.string(),
    conversationId: z.string(),
    hostId: z.string(),
    roomName: z.string(),
    mode: z.enum(['audio', 'video']),
    startedAt: z.string().datetime(),
  })
  .strict();
export type VoiceCallGroupStarted = z.infer<typeof VoiceCallGroupStartedSchema>;

export const VoiceCallParticipantJoinedSchema = z
  .object({
    callId: z.string(),
    conversationId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallParticipantJoined = z.infer<typeof VoiceCallParticipantJoinedSchema>;

export const VoiceCallParticipantLeftSchema = z
  .object({
    callId: z.string(),
    conversationId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceCallParticipantLeft = z.infer<typeof VoiceCallParticipantLeftSchema>;

export const AuthUserRegisteredEventSchema = z.object({
  type: z.literal('auth.user.registered'),
  payload: AuthUserRegisteredSchema,
});

export const AuthSessionRevokedEventSchema = z.object({
  type: z.literal('auth.session.revoked'),
  payload: AuthSessionRevokedSchema,
});

export const CoreProfileUpdatedEventSchema = z.object({
  type: z.literal('core.profile.updated'),
  payload: CoreProfileUpdatedSchema,
});

export const VoiceCallRingingEventSchema = z.object({
  type: z.literal('voice.call.ringing'),
  payload: VoiceCallRingingSchema,
});

export const VoiceCallAcceptedEventSchema = z.object({
  type: z.literal('voice.call.accepted'),
  payload: VoiceCallAcceptedSchema,
});

export const VoiceCallRejectedEventSchema = z.object({
  type: z.literal('voice.call.rejected'),
  payload: VoiceCallRejectedSchema,
});

export const VoiceCallEndedEventSchema = z.object({
  type: z.literal('voice.call.ended'),
  payload: VoiceCallEndedSchema,
});

export const VoiceCallMissedEventSchema = z.object({
  type: z.literal('voice.call.missed'),
  payload: VoiceCallMissedSchema,
});

export const VoiceCallCancelledEventSchema = z.object({
  type: z.literal('voice.call.cancelled'),
  payload: VoiceCallCancelledSchema,
});

export const VoiceCallGroupStartedEventSchema = z.object({
  type: z.literal('voice.call.group_started'),
  payload: VoiceCallGroupStartedSchema,
});

export const VoiceCallParticipantJoinedEventSchema = z.object({
  type: z.literal('voice.call.participant_joined'),
  payload: VoiceCallParticipantJoinedSchema,
});

export const VoiceCallParticipantLeftEventSchema = z.object({
  type: z.literal('voice.call.participant_left'),
  payload: VoiceCallParticipantLeftSchema,
});

export const CoreRelationshipBlockedEventSchema = z.object({
  type: z.literal('core.relationship.blocked'),
  payload: CoreRelationshipBlockedSchema,
});

export const CoreRelationshipUnblockedEventSchema = z.object({
  type: z.literal('core.relationship.unblocked'),
  payload: CoreRelationshipUnblockedSchema,
});

export const CoreRelationshipMutedEventSchema = z.object({
  type: z.literal('core.relationship.muted'),
  payload: CoreRelationshipMutedSchema,
});

export const CoreRelationshipUnmutedEventSchema = z.object({
  type: z.literal('core.relationship.unmuted'),
  payload: CoreRelationshipUnmutedSchema,
});

export const ChatConversationCreatedEventSchema = z.object({
  type: z.literal('chat.conversation.created'),
  payload: ChatConversationCreatedSchema,
});

export const ChatConversationMemberAddedEventSchema = z.object({
  type: z.literal('chat.conversation.member_added'),
  payload: ChatConversationMemberAddedSchema,
});

export const ChatConversationMemberRemovedEventSchema = z.object({
  type: z.literal('chat.conversation.member_removed'),
  payload: ChatConversationMemberRemovedSchema,
});

export const ChatConversationRenamedEventSchema = z.object({
  type: z.literal('chat.conversation.renamed'),
  payload: ChatConversationRenamedSchema,
});

export const ChatConversationDeletedEventSchema = z.object({
  type: z.literal('chat.conversation.deleted'),
  payload: ChatConversationDeletedSchema,
});

export const ChatConversationRequestAcceptedEventSchema = z.object({
  type: z.literal('chat.conversation.request_accepted'),
  payload: ChatConversationRequestAcceptedSchema,
});

export const ChatConversationRequestRejectedEventSchema = z.object({
  type: z.literal('chat.conversation.request_rejected'),
  payload: ChatConversationRequestRejectedSchema,
});

export const ChatConversationRequestExpiredEventSchema = z.object({
  type: z.literal('chat.conversation.request_expired'),
  payload: ChatConversationRequestExpiredSchema,
});

export const ChatMessageEditedEventSchema = z.object({
  type: z.literal('chat.message.edited'),
  payload: ChatMessageEditedSchema,
});

export const ChatMessageStarredEventSchema = z.object({
  type: z.literal('chat.message.starred'),
  payload: ChatMessageStarredSchema,
});

export const ChatMessageUnstarredEventSchema = z.object({
  type: z.literal('chat.message.unstarred'),
  payload: ChatMessageUnstarredSchema,
});

export const ChatMessageReactionAddedEventSchema = z.object({
  type: z.literal('chat.message.reaction.added'),
  payload: ChatMessageReactionAddedSchema,
});

export const ChatMessageReactionRemovedEventSchema = z.object({
  type: z.literal('chat.message.reaction.removed'),
  payload: ChatMessageReactionRemovedSchema,
});

export const ChatConversationRoleChangedEventSchema = z.object({
  type: z.literal('chat.conversation.role_changed'),
  payload: ChatConversationRoleChangedSchema,
});

export const ChatConversationInviteCreatedEventSchema = z.object({
  type: z.literal('chat.conversation.invite_created'),
  payload: ChatConversationInviteCreatedSchema,
});

export const ChatConversationMemberJoinedEventSchema = z.object({
  type: z.literal('chat.conversation.member_joined'),
  payload: ChatConversationMemberJoinedSchema,
});

export const CoreUserFollowedEventSchema = z.object({
  type: z.literal('core.user.followed'),
  payload: CoreUserFollowedSchema,
});

export const CoreUserUnfollowedEventSchema = z.object({
  type: z.literal('core.user.unfollowed'),
  payload: CoreUserUnfollowedSchema,
});

export const CorePostCreatedEventSchema = z.object({
  type: z.literal('core.post.created'),
  payload: CorePostCreatedSchema,
});

export const CorePostDeletedEventSchema = z.object({
  type: z.literal('core.post.deleted'),
  payload: CorePostDeletedSchema,
});

export const CorePostLikedEventSchema = z.object({
  type: z.literal('core.post.liked'),
  payload: CorePostLikedSchema,
});

export const CorePostUnlikedEventSchema = z.object({
  type: z.literal('core.post.unliked'),
  payload: CorePostUnlikedSchema,
});

export const CoreCommentCreatedEventSchema = z.object({
  type: z.literal('core.comment.created'),
  payload: CoreCommentCreatedSchema,
});

export const CoreCommentDeletedEventSchema = z.object({
  type: z.literal('core.comment.deleted'),
  payload: CoreCommentDeletedSchema,
});

export const CoreCommentRepliedEventSchema = z.object({
  type: z.literal('core.comment.replied'),
  payload: CoreCommentRepliedSchema,
});

export const CoreCommentLikedEventSchema = z.object({
  type: z.literal('core.comment.liked'),
  payload: CoreCommentLikedSchema,
});

export const CoreCommentUnlikedEventSchema = z.object({
  type: z.literal('core.comment.unliked'),
  payload: CoreCommentUnlikedSchema,
});

export const CoreCommentUpdatedEventSchema = z.object({
  type: z.literal('core.comment.updated'),
  payload: CoreCommentUpdatedSchema,
});

export const CoreCommentPinnedEventSchema = z.object({
  type: z.literal('core.comment.pinned'),
  payload: CoreCommentPinnedSchema,
});

export const CoreCommentUnpinnedEventSchema = z.object({
  type: z.literal('core.comment.unpinned'),
  payload: CoreCommentUnpinnedSchema,
});

export const CoreCommentReactionAddedEventSchema = z.object({
  type: z.literal('core.comment.reaction.added'),
  payload: CoreCommentReactionAddedSchema,
});

export const CoreCommentReactionRemovedEventSchema = z.object({
  type: z.literal('core.comment.reaction.removed'),
  payload: CoreCommentReactionRemovedSchema,
});

export const CoreVerificationRequestedSchema = z
  .object({
    requestId: z.string(),
    userId: z.string(),
    category: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreVerificationRequested = z.infer<typeof CoreVerificationRequestedSchema>;

export const CoreVerificationCancelledSchema = z
  .object({
    requestId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreVerificationCancelled = z.infer<typeof CoreVerificationCancelledSchema>;

export const CoreUserVerifiedSchema = z
  .object({
    userId: z.string(),
    category: z.string(),
    verifiedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserVerified = z.infer<typeof CoreUserVerifiedSchema>;

export const CoreVerificationRejectedSchema = z
  .object({
    requestId: z.string(),
    userId: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreVerificationRejected = z.infer<typeof CoreVerificationRejectedSchema>;

export const CoreUserUnverifiedSchema = z
  .object({
    userId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserUnverified = z.infer<typeof CoreUserUnverifiedSchema>;

export const CoreVerificationRequestedEventSchema = z.object({
  type: z.literal('core.verification.requested'),
  payload: CoreVerificationRequestedSchema,
});
export const CoreVerificationCancelledEventSchema = z.object({
  type: z.literal('core.verification.cancelled'),
  payload: CoreVerificationCancelledSchema,
});
export const CoreUserVerifiedEventSchema = z.object({
  type: z.literal('core.user.verified'),
  payload: CoreUserVerifiedSchema,
});
export const CoreVerificationRejectedEventSchema = z.object({
  type: z.literal('core.verification.rejected'),
  payload: CoreVerificationRejectedSchema,
});
export const CoreUserUnverifiedEventSchema = z.object({
  type: z.literal('core.user.unverified'),
  payload: CoreUserUnverifiedSchema,
});

export const CoreHashtagFollowedSchema = z
  .object({
    userId: z.string(),
    tag: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreHashtagFollowed = z.infer<typeof CoreHashtagFollowedSchema>;

export const CoreHashtagUnfollowedSchema = z
  .object({
    userId: z.string(),
    tag: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreHashtagUnfollowed = z.infer<typeof CoreHashtagUnfollowedSchema>;

export const CoreHashtagBannedSchema = z
  .object({
    tag: z.string(),
    bannedBy: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreHashtagBanned = z.infer<typeof CoreHashtagBannedSchema>;

export const CoreHashtagUnbannedSchema = z
  .object({
    tag: z.string(),
    unbannedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreHashtagUnbanned = z.infer<typeof CoreHashtagUnbannedSchema>;

export const CoreModerationQueuedSchema = z
  .object({
    queueId: z.string(),
    type: z.enum(['post', 'comment', 'reel']),
    contentId: z.string(),
    authorId: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreModerationQueued = z.infer<typeof CoreModerationQueuedSchema>;

export const ChatMessageMentionedSchema = z
  .object({
    messageId: z.string(),
    conversationId: z.string(),
    mentionedUserId: z.string(),
    senderId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatMessageMentioned = z.infer<typeof ChatMessageMentionedSchema>;

export const CoreUserPrivacyChangedSchema = z
  .object({
    userId: z.string(),
    isPrivate: z.boolean(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreUserPrivacyChanged = z.infer<typeof CoreUserPrivacyChangedSchema>;

export const CoreFollowRequestEventPayloadSchema = z
  .object({
    requestId: z.string(),
    requesterId: z.string(),
    targetId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreFollowRequestEventPayload = z.infer<typeof CoreFollowRequestEventPayloadSchema>;

export const CoreHashtagFollowedEventSchema = z.object({
  type: z.literal('core.hashtag.followed'),
  payload: CoreHashtagFollowedSchema,
});
export const CoreHashtagUnfollowedEventSchema = z.object({
  type: z.literal('core.hashtag.unfollowed'),
  payload: CoreHashtagUnfollowedSchema,
});
export const CoreHashtagBannedEventSchema = z.object({
  type: z.literal('core.hashtag.banned'),
  payload: CoreHashtagBannedSchema,
});
export const CoreHashtagUnbannedEventSchema = z.object({
  type: z.literal('core.hashtag.unbanned'),
  payload: CoreHashtagUnbannedSchema,
});
export const CoreModerationQueuedEventSchema = z.object({
  type: z.literal('core.moderation.queued'),
  payload: CoreModerationQueuedSchema,
});
export const ChatMessageMentionedEventSchema = z.object({
  type: z.literal('chat.message.mentioned'),
  payload: ChatMessageMentionedSchema,
});
export const CoreUserPrivacyChangedEventSchema = z.object({
  type: z.literal('core.user.privacy_changed'),
  payload: CoreUserPrivacyChangedSchema,
});
export const CoreFollowRequestCreatedEventSchema = z.object({
  type: z.literal('core.follow_request.created'),
  payload: CoreFollowRequestEventPayloadSchema,
});
export const CoreFollowRequestApprovedEventSchema = z.object({
  type: z.literal('core.follow_request.approved'),
  payload: CoreFollowRequestEventPayloadSchema,
});
export const CoreFollowRequestCancelledEventSchema = z.object({
  type: z.literal('core.follow_request.cancelled'),
  payload: CoreFollowRequestEventPayloadSchema,
});
export const CoreFollowRequestWithdrawnEventSchema = z.object({
  type: z.literal('core.follow_request.withdrawn'),
  payload: CoreFollowRequestEventPayloadSchema,
});

export const CoreUserMentionedEventSchema = z.object({
  type: z.literal('core.user.mentioned'),
  payload: CoreUserMentionedSchema,
});

export const CoreHashtagCreatedEventSchema = z.object({
  type: z.literal('core.hashtag.created'),
  payload: CoreHashtagCreatedSchema,
});

export const CorePostSavedEventSchema = z.object({
  type: z.literal('core.post.saved'),
  payload: CorePostSavedSchema,
});

export const CorePostUnsavedEventSchema = z.object({
  type: z.literal('core.post.unsaved'),
  payload: CorePostUnsavedSchema,
});

export const CoreReelSavedEventSchema = z.object({
  type: z.literal('core.reel.saved'),
  payload: CoreReelSavedSchema,
});

export const CoreReelUnsavedEventSchema = z.object({
  type: z.literal('core.reel.unsaved'),
  payload: CoreReelUnsavedSchema,
});

export const CoreCommentSavedEventSchema = z.object({
  type: z.literal('core.comment.saved'),
  payload: CoreCommentSavedSchema,
});

export const CoreCommentUnsavedEventSchema = z.object({
  type: z.literal('core.comment.unsaved'),
  payload: CoreCommentUnsavedSchema,
});

export const CoreContentSharedEventSchema = z.object({
  type: z.literal('core.content.shared'),
  payload: CoreContentSharedSchema,
});

export const CorePostEditedEventSchema = z.object({
  type: z.literal('core.post.edited'),
  payload: CorePostEditedSchema,
});

export const CorePostUpdatedEventSchema = z.object({
  type: z.literal('core.post.updated'),
  payload: CorePostUpdatedSchema,
});

export const CoreReportCreatedEventSchema = z.object({
  type: z.literal('core.report.created'),
  payload: CoreReportCreatedSchema,
});

export const CoreReportResolvedEventSchema = z.object({
  type: z.literal('core.report.resolved'),
  payload: CoreReportResolvedSchema,
});

export const CoreUserBannedEventSchema = z.object({
  type: z.literal('core.user.banned'),
  payload: CoreUserBannedSchema,
});

export const CoreUserUnbannedEventSchema = z.object({
  type: z.literal('core.user.unbanned'),
  payload: CoreUserUnbannedSchema,
});

export const AuthSessionRevokedDeviceSchema = z
  .object({
    userId: z.string(),
    sessionId: z.string(),
    reason: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type AuthSessionRevokedDevice = z.infer<typeof AuthSessionRevokedDeviceSchema>;

export const CoreStoryCreatedSchema = z
  .object({
    storyId: z.string(),
    authorId: z.string(),
    mediaType: z.enum(['image', 'video']),
    at: z.string().datetime(),
  })
  .strict();
export type CoreStoryCreated = z.infer<typeof CoreStoryCreatedSchema>;

export const CoreStoryDeletedSchema = z
  .object({
    storyId: z.string(),
    authorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreStoryDeleted = z.infer<typeof CoreStoryDeletedSchema>;

export const CoreReelCreatedSchema = z
  .object({
    reelId: z.string(),
    authorId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelCreated = z.infer<typeof CoreReelCreatedSchema>;

export const CoreReelLikedSchema = z
  .object({
    reelId: z.string(),
    authorId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelLiked = z.infer<typeof CoreReelLikedSchema>;

export const CoreReelUnlikedSchema = z
  .object({
    reelId: z.string(),
    authorId: z.string(),
    userId: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelUnliked = z.infer<typeof CoreReelUnlikedSchema>;

export const CoreReelViewedSchema = z
  .object({
    reelId: z.string(),
    authorId: z.string(),
    viewCountBatch: z.number().int().min(1),
    at: z.string().datetime(),
  })
  .strict();
export type CoreReelViewed = z.infer<typeof CoreReelViewedSchema>;

export const SpacesSpaceCreatedSchema = z
  .object({
    spaceId: z.string(),
    ownerId: z.string(),
    name: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesSpaceCreated = z.infer<typeof SpacesSpaceCreatedSchema>;

export const SpacesSpaceUpdatedSchema = z
  .object({
    spaceId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesSpaceUpdated = z.infer<typeof SpacesSpaceUpdatedSchema>;

export const SpacesSpaceDeletedSchema = z
  .object({
    spaceId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesSpaceDeleted = z.infer<typeof SpacesSpaceDeletedSchema>;

export const SpacesMemberAddedSchema = z
  .object({
    spaceId: z.string(),
    userId: z.string(),
    addedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesMemberAdded = z.infer<typeof SpacesMemberAddedSchema>;

export const SpacesMemberRemovedSchema = z
  .object({
    spaceId: z.string(),
    userId: z.string(),
    removedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesMemberRemoved = z.infer<typeof SpacesMemberRemovedSchema>;

export const SpacesRoleChangedSchema = z
  .object({
    spaceId: z.string(),
    roleId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesRoleChanged = z.infer<typeof SpacesRoleChangedSchema>;

export const SpacesMemberRolesChangedSchema = z
  .object({
    spaceId: z.string(),
    userId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesMemberRolesChanged = z.infer<typeof SpacesMemberRolesChangedSchema>;

export const SpacesChannelCreatedSchema = z
  .object({
    spaceId: z.string(),
    channelId: z.string(),
    kind: z.enum(['text', 'voice', 'announcement', 'forum']),
    name: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesChannelCreated = z.infer<typeof SpacesChannelCreatedSchema>;

export const SpacesChannelUpdatedSchema = z
  .object({
    spaceId: z.string(),
    channelId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesChannelUpdated = z.infer<typeof SpacesChannelUpdatedSchema>;

export const SpacesChannelDeletedSchema = z
  .object({
    spaceId: z.string(),
    channelId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesChannelDeleted = z.infer<typeof SpacesChannelDeletedSchema>;

export const SpacesChannelPermissionsChangedSchema = z
  .object({
    spaceId: z.string(),
    channelId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type SpacesChannelPermissionsChanged = z.infer<typeof SpacesChannelPermissionsChangedSchema>;

export const ChatMessagePinnedSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    pinnedBy: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatMessagePinned = z.infer<typeof ChatMessagePinnedSchema>;

export const ChatMessageUnpinnedSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    by: z.string(),
    at: z.string().datetime(),
  })
  .strict();
export type ChatMessageUnpinned = z.infer<typeof ChatMessageUnpinnedSchema>;

export const ChatMessageSystemSchema = z
  .object({
    conversationId: z.string(),
    messageId: z.string(),
    systemType: z.string(),
    metadata: z.record(z.string(), z.unknown()),
    at: z.string().datetime(),
  })
  .strict();
export type ChatMessageSystem = z.infer<typeof ChatMessageSystemSchema>;

export const ChatMessagePinnedEventSchema = z.object({
  type: z.literal('chat.message.pinned'),
  payload: ChatMessagePinnedSchema,
});

export const ChatMessageUnpinnedEventSchema = z.object({
  type: z.literal('chat.message.unpinned'),
  payload: ChatMessageUnpinnedSchema,
});

export const ChatMessageSystemEventSchema = z.object({
  type: z.literal('chat.message.system'),
  payload: ChatMessageSystemSchema,
});

export const AuthSessionRevokedDeviceEventSchema = z.object({
  type: z.literal('auth.session.revoked_device'),
  payload: AuthSessionRevokedDeviceSchema,
});

export const CoreStoryCreatedEventSchema = z.object({
  type: z.literal('core.story.created'),
  payload: CoreStoryCreatedSchema,
});

export const CoreStoryDeletedEventSchema = z.object({
  type: z.literal('core.story.deleted'),
  payload: CoreStoryDeletedSchema,
});

export const CoreReelCreatedEventSchema = z.object({
  type: z.literal('core.reel.created'),
  payload: CoreReelCreatedSchema,
});

export const CoreReelLikedEventSchema = z.object({
  type: z.literal('core.reel.liked'),
  payload: CoreReelLikedSchema,
});

export const CoreReelUnlikedEventSchema = z.object({
  type: z.literal('core.reel.unliked'),
  payload: CoreReelUnlikedSchema,
});

export const CoreReelViewedEventSchema = z.object({
  type: z.literal('core.reel.viewed'),
  payload: CoreReelViewedSchema,
});

export const SpacesSpaceCreatedEventSchema = z.object({
  type: z.literal('spaces.space.created'),
  payload: SpacesSpaceCreatedSchema,
});

export const SpacesSpaceUpdatedEventSchema = z.object({
  type: z.literal('spaces.space.updated'),
  payload: SpacesSpaceUpdatedSchema,
});

export const SpacesSpaceDeletedEventSchema = z.object({
  type: z.literal('spaces.space.deleted'),
  payload: SpacesSpaceDeletedSchema,
});

export const SpacesMemberAddedEventSchema = z.object({
  type: z.literal('spaces.member.added'),
  payload: SpacesMemberAddedSchema,
});

export const SpacesMemberRemovedEventSchema = z.object({
  type: z.literal('spaces.member.removed'),
  payload: SpacesMemberRemovedSchema,
});

export const SpacesRoleChangedEventSchema = z.object({
  type: z.literal('spaces.role.changed'),
  payload: SpacesRoleChangedSchema,
});

export const SpacesMemberRolesChangedEventSchema = z.object({
  type: z.literal('spaces.member.roles.changed'),
  payload: SpacesMemberRolesChangedSchema,
});

export const SpacesChannelCreatedEventSchema = z.object({
  type: z.literal('spaces.channel.created'),
  payload: SpacesChannelCreatedSchema,
});

export const SpacesChannelUpdatedEventSchema = z.object({
  type: z.literal('spaces.channel.updated'),
  payload: SpacesChannelUpdatedSchema,
});

export const SpacesChannelDeletedEventSchema = z.object({
  type: z.literal('spaces.channel.deleted'),
  payload: SpacesChannelDeletedSchema,
});

export const SpacesChannelPermissionsChangedEventSchema = z.object({
  type: z.literal('spaces.channel.permissions.changed'),
  payload: SpacesChannelPermissionsChangedSchema,
});

export const VoiceSpacesParticipantStateChangedSchema = z
  .object({
    spaceId: z.string(),
    channelId: z.string(),
    action: z.enum(['joined', 'left', 'updated', 'moved_afk']),
    userId: z.string(),
    muted: z.boolean().optional(),
    deafened: z.boolean().optional(),
    serverMuted: z.boolean().optional(),
    serverDeafened: z.boolean().optional(),
    video: z.boolean().optional(),
    speaking: z.boolean().optional(),
    afkChannelId: z.string().optional(),
    at: z.string().datetime(),
  })
  .strict();
export type VoiceSpacesParticipantStateChanged = z.infer<
  typeof VoiceSpacesParticipantStateChangedSchema
>;

export const VoiceSpacesParticipantStateChangedEventSchema = z.object({
  type: z.literal('voice.spaces.participant_state_changed'),
  payload: VoiceSpacesParticipantStateChangedSchema,
});

export const CoreLiveStartedSchema = z
  .object({
    streamId: z.string(),
    hostId: z.string(),
    title: z.string(),
    category: z.enum(['gaming', 'music', 'talk', 'education', 'other']),
    at: z.string().datetime(),
  })
  .strict();
export type CoreLiveStarted = z.infer<typeof CoreLiveStartedSchema>;

export const CoreLiveStartedEventSchema = z.object({
  type: z.literal('core.live.started'),
  payload: CoreLiveStartedSchema,
});

export const CoreLiveEndedSchema = z
  .object({
    streamId: z.string(),
    hostId: z.string(),
    durationSeconds: z.number().int().min(0),
    peakViewers: z.number().int().min(0),
    endReason: z.enum(['host_ended', 'livekit_closed', 'max_duration', 'error']),
    at: z.string().datetime(),
  })
  .strict();
export type CoreLiveEnded = z.infer<typeof CoreLiveEndedSchema>;

export const CoreLiveEndedEventSchema = z.object({
  type: z.literal('core.live.ended'),
  payload: CoreLiveEndedSchema,
});

export const CoreLiveChatSchema = z
  .object({
    id: z.string().optional(),
    streamId: z.string(),
    userId: z.string(),
    body: z.string(),
    username: z.string().optional(),
    name: z.string().nullable().optional(),
    avatarUrl: z.string().nullable().optional(),
    verified: z.boolean().optional(),
    at: z.string().datetime(),
  })
  .strict();
export type CoreLiveChat = z.infer<typeof CoreLiveChatSchema>;

export const CoreLiveChatEventSchema = z.object({
  type: z.literal('core.live.chat'),
  payload: CoreLiveChatSchema,
});

export const CoreLiveViewerCountSchema = z
  .object({
    streamId: z.string(),
    count: z.number().int().min(0),
    at: z.string().datetime(),
  })
  .strict();
export type CoreLiveViewerCount = z.infer<typeof CoreLiveViewerCountSchema>;

export const CoreLiveViewerCountEventSchema = z.object({
  type: z.literal('core.live.viewer_count'),
  payload: CoreLiveViewerCountSchema,
});

export const EventSchema = z.discriminatedUnion('type', [
  AuthUserRegisteredEventSchema,
  AuthSessionRevokedEventSchema,
  AuthSessionRevokedDeviceEventSchema,
  CoreProfileUpdatedEventSchema,
  VoiceCallRingingEventSchema,
  VoiceCallAcceptedEventSchema,
  VoiceCallRejectedEventSchema,
  VoiceCallEndedEventSchema,
  VoiceCallMissedEventSchema,
  VoiceCallCancelledEventSchema,
  CoreRelationshipBlockedEventSchema,
  CoreRelationshipUnblockedEventSchema,
  CoreRelationshipMutedEventSchema,
  CoreRelationshipUnmutedEventSchema,
  ChatConversationCreatedEventSchema,
  ChatConversationMemberAddedEventSchema,
  ChatConversationMemberRemovedEventSchema,
  ChatConversationRenamedEventSchema,
  ChatConversationDeletedEventSchema,
  ChatConversationRequestAcceptedEventSchema,
  ChatConversationRequestRejectedEventSchema,
  ChatConversationRequestExpiredEventSchema,
  ChatMessageEditedEventSchema,
  ChatMessageStarredEventSchema,
  ChatMessageUnstarredEventSchema,
  ChatMessageReactionAddedEventSchema,
  ChatMessageReactionRemovedEventSchema,
  ChatConversationRoleChangedEventSchema,
  ChatConversationInviteCreatedEventSchema,
  ChatConversationMemberJoinedEventSchema,
  VoiceCallGroupStartedEventSchema,
  VoiceCallParticipantJoinedEventSchema,
  VoiceCallParticipantLeftEventSchema,
  CoreUserFollowedEventSchema,
  CoreUserUnfollowedEventSchema,
  CorePostCreatedEventSchema,
  CorePostDeletedEventSchema,
  CorePostLikedEventSchema,
  CorePostUnlikedEventSchema,
  CoreCommentCreatedEventSchema,
  CoreCommentDeletedEventSchema,
  CoreCommentRepliedEventSchema,
  CoreCommentLikedEventSchema,
  CoreCommentUnlikedEventSchema,
  CoreCommentUpdatedEventSchema,
  CoreCommentPinnedEventSchema,
  CoreCommentUnpinnedEventSchema,
  CoreCommentReactionAddedEventSchema,
  CoreCommentReactionRemovedEventSchema,
  CoreUserMentionedEventSchema,
  CoreHashtagCreatedEventSchema,
  CorePostSavedEventSchema,
  CorePostUnsavedEventSchema,
  CoreReelSavedEventSchema,
  CoreReelUnsavedEventSchema,
  CoreCommentSavedEventSchema,
  CoreCommentUnsavedEventSchema,
  CoreContentSharedEventSchema,
  CorePostEditedEventSchema,
  CorePostUpdatedEventSchema,
  CoreReportCreatedEventSchema,
  CoreReportResolvedEventSchema,
  CoreUserBannedEventSchema,
  CoreUserUnbannedEventSchema,
  CoreStoryCreatedEventSchema,
  CoreStoryDeletedEventSchema,
  CoreReelCreatedEventSchema,
  CoreReelLikedEventSchema,
  CoreReelUnlikedEventSchema,
  CoreReelViewedEventSchema,
  SpacesSpaceCreatedEventSchema,
  SpacesSpaceUpdatedEventSchema,
  SpacesSpaceDeletedEventSchema,
  SpacesMemberAddedEventSchema,
  SpacesMemberRemovedEventSchema,
  SpacesRoleChangedEventSchema,
  SpacesMemberRolesChangedEventSchema,
  SpacesChannelCreatedEventSchema,
  SpacesChannelUpdatedEventSchema,
  SpacesChannelDeletedEventSchema,
  SpacesChannelPermissionsChangedEventSchema,
  CoreVerificationRequestedEventSchema,
  CoreVerificationCancelledEventSchema,
  CoreUserVerifiedEventSchema,
  CoreVerificationRejectedEventSchema,
  CoreUserUnverifiedEventSchema,
  CoreHashtagFollowedEventSchema,
  CoreHashtagUnfollowedEventSchema,
  CoreHashtagBannedEventSchema,
  CoreHashtagUnbannedEventSchema,
  CoreModerationQueuedEventSchema,
  ChatMessageMentionedEventSchema,
  CoreUserPrivacyChangedEventSchema,
  CoreFollowRequestCreatedEventSchema,
  CoreFollowRequestApprovedEventSchema,
  CoreFollowRequestCancelledEventSchema,
  CoreFollowRequestWithdrawnEventSchema,
  ChatMessagePinnedEventSchema,
  ChatMessageUnpinnedEventSchema,
  ChatMessageSystemEventSchema,
  VoiceSpacesParticipantStateChangedEventSchema,
  CoreLiveStartedEventSchema,
  CoreLiveEndedEventSchema,
  CoreLiveChatEventSchema,
  CoreLiveViewerCountEventSchema,
]);

export type NebronEvent =
  | { type: 'auth.user.registered'; payload: AuthUserRegistered }
  | { type: 'auth.session.revoked'; payload: AuthSessionRevoked }
  | { type: 'core.profile.updated'; payload: CoreProfileUpdated }
  | { type: 'voice.call.ringing'; payload: VoiceCallRinging }
  | { type: 'voice.call.accepted'; payload: VoiceCallAccepted }
  | { type: 'voice.call.rejected'; payload: VoiceCallRejected }
  | { type: 'voice.call.ended'; payload: VoiceCallEnded }
  | { type: 'voice.call.missed'; payload: VoiceCallMissed }
  | { type: 'voice.call.cancelled'; payload: VoiceCallCancelled }
  | { type: 'voice.call.group_started'; payload: VoiceCallGroupStarted }
  | { type: 'voice.call.participant_joined'; payload: VoiceCallParticipantJoined }
  | { type: 'voice.call.participant_left'; payload: VoiceCallParticipantLeft }
  | { type: 'core.relationship.blocked'; payload: CoreRelationshipBlocked }
  | { type: 'core.relationship.unblocked'; payload: CoreRelationshipUnblocked }
  | { type: 'core.relationship.muted'; payload: CoreRelationshipMuted }
  | { type: 'core.relationship.unmuted'; payload: CoreRelationshipUnmuted }
  | { type: 'chat.conversation.created'; payload: ChatConversationCreated }
  | { type: 'chat.conversation.member_added'; payload: ChatConversationMemberAdded }
  | { type: 'chat.conversation.member_removed'; payload: ChatConversationMemberRemoved }
  | { type: 'chat.conversation.renamed'; payload: ChatConversationRenamed }
  | { type: 'chat.conversation.deleted'; payload: ChatConversationDeleted }
  | { type: 'chat.conversation.request_accepted'; payload: ChatConversationRequestAccepted }
  | { type: 'chat.conversation.request_rejected'; payload: ChatConversationRequestRejected }
  | { type: 'chat.conversation.request_expired'; payload: ChatConversationRequestExpired }
  | { type: 'chat.message.edited'; payload: ChatMessageEdited }
  | { type: 'chat.message.starred'; payload: ChatMessageStarred }
  | { type: 'chat.message.unstarred'; payload: ChatMessageUnstarred }
  | { type: 'chat.message.reaction.added'; payload: ChatMessageReactionAdded }
  | { type: 'chat.message.reaction.removed'; payload: ChatMessageReactionRemoved }
  | { type: 'chat.conversation.role_changed'; payload: ChatConversationRoleChanged }
  | { type: 'chat.conversation.invite_created'; payload: ChatConversationInviteCreated }
  | { type: 'chat.conversation.member_joined'; payload: ChatConversationMemberJoined }
  | { type: 'voice.call.group_started'; payload: VoiceCallGroupStarted }
  | { type: 'voice.call.participant_joined'; payload: VoiceCallParticipantJoined }
  | { type: 'voice.call.participant_left'; payload: VoiceCallParticipantLeft }
  | { type: 'core.user.followed'; payload: CoreUserFollowed }
  | { type: 'core.user.unfollowed'; payload: CoreUserUnfollowed }
  | { type: 'core.post.created'; payload: CorePostCreated }
  | { type: 'core.post.deleted'; payload: CorePostDeleted }
  | { type: 'core.post.liked'; payload: CorePostLiked }
  | { type: 'core.post.unliked'; payload: CorePostUnliked }
  | { type: 'core.comment.created'; payload: CoreCommentCreated }
  | { type: 'core.comment.deleted'; payload: CoreCommentDeleted }
  | { type: 'core.comment.replied'; payload: CoreCommentReplied }
  | { type: 'core.comment.liked'; payload: CoreCommentLiked }
  | { type: 'core.comment.unliked'; payload: CoreCommentUnliked }
  | { type: 'core.comment.updated'; payload: CoreCommentUpdated }
  | { type: 'core.comment.pinned'; payload: CoreCommentPinned }
  | { type: 'core.comment.unpinned'; payload: CoreCommentUnpinned }
  | { type: 'core.comment.reaction.added'; payload: CoreCommentReactionAdded }
  | { type: 'core.comment.reaction.removed'; payload: CoreCommentReactionRemoved }
  | { type: 'core.user.mentioned'; payload: CoreUserMentioned }
  | { type: 'core.hashtag.created'; payload: CoreHashtagCreated }
  | { type: 'core.post.saved'; payload: CorePostSaved }
  | { type: 'core.post.unsaved'; payload: CorePostUnsaved }
  | { type: 'core.reel.saved'; payload: CoreReelSaved }
  | { type: 'core.reel.unsaved'; payload: CoreReelUnsaved }
  | { type: 'core.comment.saved'; payload: CoreCommentSaved }
  | { type: 'core.comment.unsaved'; payload: CoreCommentUnsaved }
  | { type: 'core.content.shared'; payload: CoreContentShared }
  | { type: 'core.post.edited'; payload: CorePostEdited }
  | { type: 'core.post.updated'; payload: CorePostUpdated }
  | { type: 'core.report.created'; payload: CoreReportCreated }
  | { type: 'core.report.resolved'; payload: CoreReportResolved }
  | { type: 'core.user.banned'; payload: CoreUserBanned }
  | { type: 'core.user.unbanned'; payload: CoreUserUnbanned }
  | { type: 'core.story.created'; payload: CoreStoryCreated }
  | { type: 'core.story.deleted'; payload: CoreStoryDeleted }
  | { type: 'core.reel.created'; payload: CoreReelCreated }
  | { type: 'core.reel.liked'; payload: CoreReelLiked }
  | { type: 'core.reel.unliked'; payload: CoreReelUnliked }
  | { type: 'core.reel.viewed'; payload: CoreReelViewed }
  | { type: 'spaces.space.created'; payload: SpacesSpaceCreated }
  | { type: 'spaces.space.updated'; payload: SpacesSpaceUpdated }
  | { type: 'spaces.space.deleted'; payload: SpacesSpaceDeleted }
  | { type: 'spaces.member.added'; payload: SpacesMemberAdded }
  | { type: 'spaces.member.removed'; payload: SpacesMemberRemoved }
  | { type: 'spaces.role.changed'; payload: SpacesRoleChanged }
  | { type: 'spaces.member.roles.changed'; payload: SpacesMemberRolesChanged }
  | { type: 'spaces.channel.created'; payload: SpacesChannelCreated }
  | { type: 'spaces.channel.updated'; payload: SpacesChannelUpdated }
  | { type: 'spaces.channel.deleted'; payload: SpacesChannelDeleted }
  | { type: 'spaces.channel.permissions.changed'; payload: SpacesChannelPermissionsChanged }
  | { type: 'auth.session.revoked_device'; payload: AuthSessionRevokedDevice }
  | { type: 'core.verification.requested'; payload: CoreVerificationRequested }
  | { type: 'core.verification.cancelled'; payload: CoreVerificationCancelled }
  | { type: 'core.user.verified'; payload: CoreUserVerified }
  | { type: 'core.verification.rejected'; payload: CoreVerificationRejected }
  | { type: 'core.user.unverified'; payload: CoreUserUnverified }
  | { type: 'core.hashtag.followed'; payload: CoreHashtagFollowed }
  | { type: 'core.hashtag.unfollowed'; payload: CoreHashtagUnfollowed }
  | { type: 'core.hashtag.banned'; payload: CoreHashtagBanned }
  | { type: 'core.hashtag.unbanned'; payload: CoreHashtagUnbanned }
  | { type: 'core.moderation.queued'; payload: CoreModerationQueued }
  | { type: 'chat.message.mentioned'; payload: ChatMessageMentioned }
  | { type: 'core.user.privacy_changed'; payload: CoreUserPrivacyChanged }
  | { type: 'core.follow_request.created'; payload: CoreFollowRequestEventPayload }
  | { type: 'core.follow_request.approved'; payload: CoreFollowRequestEventPayload }
  | { type: 'core.follow_request.cancelled'; payload: CoreFollowRequestEventPayload }
  | { type: 'core.follow_request.withdrawn'; payload: CoreFollowRequestEventPayload }
  | { type: 'chat.message.pinned'; payload: ChatMessagePinned }
  | { type: 'chat.message.unpinned'; payload: ChatMessageUnpinned }
  | { type: 'chat.message.system'; payload: ChatMessageSystem }
  | { type: 'voice.spaces.participant_state_changed'; payload: VoiceSpacesParticipantStateChanged }
  | { type: 'core.live.started'; payload: CoreLiveStarted }
  | { type: 'core.live.ended'; payload: CoreLiveEnded }
  | { type: 'core.live.chat'; payload: CoreLiveChat }
  | { type: 'core.live.viewer_count'; payload: CoreLiveViewerCount };

/**
 * Validates `{ type, payload }` against the corresponding event schema.
 * Throws ZodError on mismatch or unknown event type.
 */
export function parseEvent(raw: unknown): NebronEvent {
  return EventSchema.parse(raw);
}

/**
 * Safe version of parseEvent returning a Zod SafeParseReturnType.
 */
export function safeParseEvent(raw: unknown) {
  return EventSchema.safeParse(raw);
}
