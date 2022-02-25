import ToastManager, { Options, Ref, ToastType } from './ToastManager'

let toast: null | Ref = null

export function setRef(ref: Ref) {
  toast = ref
}

export function getRef() {
  return toast
}

export function clearRef() {
  toast = null
}

export function showSuccess(options: Options) {
  toast?.show({ ...options, type: ToastType.Success })
}

export function showError(options: Options) {
  toast?.show({ ...options, type: ToastType.Error })
}

export function showInfo(options: Options) {
  toast?.show({ ...options, type: ToastType.Info })
}

export function showWarning(options: Options) {
  toast?.show({ ...options, type: ToastType.Warning })
}

export function hide() {
  toast?.hide()
}

export { ToastManager }
