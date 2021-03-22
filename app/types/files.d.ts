export = Files
export as namespace Files

declare namespace Files {
  interface File {
    name?: string
    type?: string
    uri?: string
  }

  type Uri = string
}
