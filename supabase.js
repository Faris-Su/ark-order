const SUPABASE_URL = "https://sxmgmsavoprpotsidctq.supabase.co";

const SUPABASE_KEY = "sb_publishable_Ut6vVeQHcOEfPzshRqFFrg_q6H7NX_j";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase连接成功");