import { createClient } from "@supabase/supabase-js/dist/index.cjs";
const supabaseUrl = "https://metwauohjukoxldatxyh.supabase.co"
const supabaseKey = "sb_publishable_jrTjyCRiSScJFNcydy22AQ_919nq5RP"

export const supabase = createClient (supabaseUrl,supabaseKey)

