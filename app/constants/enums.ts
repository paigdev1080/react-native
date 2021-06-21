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
  Image = 'IMAGE',
  Video = 'VIDEO',
  Audio = 'AUDIO',
}

export enum ChatMessageContentType {
  Attachment = 'ATTACHMENT',
  Text = 'TEXT',
}
