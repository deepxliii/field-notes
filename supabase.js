
const SUPABASE_URL = "https://itveissqsyfiyrlhaphv.supabase.co";
const SUPABASE_KEY = "sb_publishable_8O9fAcbCC0VWNITJ_im6Hw_vMvMPI42";


const thoughtDB = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
// Anonymous identity for thought ownership
async function getAnonymousUser() {
  const { data: { session } } = await thoughtDB.auth.getSession();

  if (session) {
    return session.user;
  }

  const { data, error } = await thoughtDB.auth.signInAnonymously();

  if (error) {
    console.error("Anonymous sign-in failed:", error);
    return null;
  }

  return data.user;
}
