import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    'https://duvhdusiolrkwteveetj.supabase.co',
    'sb_publishable_YUxZ7OPPqUMPUJZAT3Z6eg_zK7Okrir'
  )
}