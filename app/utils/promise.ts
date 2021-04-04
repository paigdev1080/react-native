function sleep(ms: number): Promise<any> {
  return new Promise<any>((resolve) => setTimeout(resolve, ms))
}

export default { sleep }
