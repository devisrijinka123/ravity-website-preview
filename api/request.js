import { requestDemo } from '../src/request.mjs'

export default {
  fetch(request) {
    return requestDemo(request)
  },
}
