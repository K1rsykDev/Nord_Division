import { supabase } from "@/integrations/supabase/client";

interface ItemReport {
  name: string;
  quantity: number;
  materialsPerItem: number;
}

interface ReportData {
  nickname: string;
  staticId: string;
  items: ItemReport[];
}

export async function sendDiscordReport(data: ReportData): Promise<{ success: boolean; message: string }> {
  const { data: response, error } = await supabase.functions.invoke("send-discord-webhook", {
    body: data,
  });

  if (error) {
    console.error("Error sending report:", error);
    throw new Error(error.message || "Помилка при відправці звіту");
  }

  if (!response.success) {
    throw new Error(response.error || "Помилка при відправці звіту");
  }

  return response;
}
