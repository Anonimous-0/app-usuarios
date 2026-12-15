import { afterEach, vi } from "vitest"

afterEach(()=>{

    localStorege.clear()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})