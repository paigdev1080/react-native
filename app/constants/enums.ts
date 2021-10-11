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

export enum Coin {
  ethereum = 'ethereum',
  bitcoin = 'bitcoin',
  tron = 'tron',
  CAKE = 'CAKE',
  BNB = 'BNB',
  BEP20USDT = 'BEP20USDT',
}

export enum StakingPool {
  AutoCAKE = 'AutoCAKE',
}

// TODO: kinda mix of events and actions
export enum Event {
  AttachmentListItemVideoContentStop = 'AttachmentListItemVideoContentStop',
  AttachmentUploadStop = 'AttachmentUploadStop',
  AttachmentUploadDidStop = 'AttachmentUploadDidStop',
}
