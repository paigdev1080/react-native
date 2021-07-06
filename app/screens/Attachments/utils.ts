// import { DateTime, Duration, Interval } from 'luxon'

import { ChatAttachmentKind } from 'constants/enums'

export enum Section {
  Photo = 0,
  Video,
  GIF,
  Links,
}

export const SectionAttachmentKinds = {
  [Section.Photo]: ChatAttachmentKind.Image,
  [Section.Video]: ChatAttachmentKind.Video,
  [Section.GIF]: ChatAttachmentKind.Animation,
  [Section.Links]: ChatAttachmentKind.Link,
}

function isGroupedSection(section: Section) {
  return section === Section.Photo || section === Section.Video || section === Section.GIF
}

// TODO: implement intervals split
function prepareListData(attachments: Api.ChatAttachment[], group = false) {
  if (!attachments.length) return []

  const result = [{ key: attachments?.[0]?.id, data: group ? [attachments] : attachments }]

  return result
}

export { isGroupedSection, prepareListData }
