import { supabase } from "./src/integrations/supabase/client.ts";

async function check() {
  const { count, error } = await supabase
    .from("compounds")
    .select("*", { count: "exact", head: true });
    
  if (error) {
    console.error("Error:", error);
  } else {
    console.log("Count:", count);
  }
}

check();
