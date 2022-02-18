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
  Animation = 'animation',
  Audio = 'audio',
  Image = 'image',
  Link = 'link',
  Video = 'video',
}

export enum ChatMessageContentType {
  Attachment = 'attachment',
  Text = 'text',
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

export enum Timeframe {
  Year = 'year',
  Quarter = 'quarter',
  Month = 'month',
  Week = 'week',
  Day = 'day',
}

export enum NotificationEvent {
  MessageCreated = 'messageCreated',
}

export enum NotificationKind {
  ContactCreated = 'contactCreated',
  DeFiTransactionFailed = 'deFiTransactionFailed',
  InviteCreated = 'inviteCreated',
  RequestAccepted = 'requestAccepted',
  RequestCreated = 'requestCreated',
  RequestDeclined = 'requestDeclined',
  SpentApproved = 'spentApproved',
  StakeCompleted = 'stakeCompleted',
  StakingUnlocked = 'stakingUnlocked',
  Swapped = 'swapped',
  TransactionCreated = 'transactionCreated',
  UnstakeCompleted = 'unstakeCompleted',
}

export enum DeFiTransactionKind {
  ApproveSpent = 'approveSpent',
  InternalFee = 'internalFee',
  Stake = 'stake',
  Swap = 'swap',
  Unstake = 'unstake',
}

export enum ChatParticipantRole {
  Admin = 'admin',
  Member = 'member',
}

// TODO: kinda mix of events and actions
export enum Event {
  AttachmentListItemVideoContentStop = 'AttachmentListItemVideoContentStop',
  AttachmentUploadStop = 'AttachmentUploadStop',
  AttachmentUploadDidStop = 'AttachmentUploadDidStop',
}
