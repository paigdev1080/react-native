export enum RequestState {
  pending = 'pending',
  accepted = 'accepted',
  declined = 'declined',
}

export enum Direction {
  both = 'both',
  incoming = 'incoming',
  outgoing = 'outgoing',
}

export enum AttachmentType {
  VoiceMessage = 'voiceMessage',
  Image = 'image',
  Video = 'video',
}

export enum ChatAttachmentKind {
  Animation = 'ANIMATION',
  Audio = 'AUDIO',
  Image = 'IMAGE',
  Link = 'LINK',
  Video = 'VIDEO',
}

export enum ChatMessageContentType {
  Attachment = 'ATTACHMENT',
  Text = 'TEXT',
}

// TODO: kinda mix of events and actions
export enum Event {
  AttachmentListItemVideoContentStop = 'AttachmentListItemVideoContentStop',
  AttachmentUploadStop = 'AttachmentUploadStop',
  AttachmentUploadDidStop = 'AttachmentUploadDidStop',
}
