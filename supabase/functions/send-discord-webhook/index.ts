import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ItemReport {
  name: string;
  quantity: number;
  materialsPerItem: number;
}

interface ReportRequest {
  nickname: string;
  staticId: string;
  items: ItemReport[];
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const webhookUrl = Deno.env.get("DISCORD_WEBHOOK_URL");
    
    if (!webhookUrl) {
      console.error("DISCORD_WEBHOOK_URL not configured");
      throw new Error("Discord webhook URL not configured");
    }

    const { nickname, staticId, items }: ReportRequest = await req.json();

    console.log("Received report request:", { nickname, staticId, itemCount: items.length });

    // Filter items with quantity > 0
    const activeItems = items.filter(item => item.quantity > 0);

    if (activeItems.length === 0) {
      return new Response(
        JSON.stringify({ error: "Не вибрано жодного предмету" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Calculate totals
    const totalItems = activeItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalMaterials = activeItems.reduce((sum, item) => sum + (item.quantity * item.materialsPerItem), 0);

    // Build embed fields for items
    const itemFields = activeItems.map(item => ({
      name: item.name,
      value: `Кількість: **${item.quantity}** шт.\nМатеріали: **${item.quantity * item.materialsPerItem}** од.`,
      inline: true,
    }));

    // Discord embed
    const embed = {
      title: "📦 Звіт складу — Видача предметів",
      color: 0x22c55e, // Green color
      thumbnail: {
        url: "https://i.imgur.com/xQGRPDv.png",
      },
      fields: [
        {
          name: "👤 Нік у грі",
          value: nickname,
          inline: true,
        },
        {
          name: "🆔 Static",
          value: staticId,
          inline: true,
        },
        {
          name: "\u200B",
          value: "━━━━━━━━━━━━━━━━━━━━━━",
          inline: false,
        },
        ...itemFields,
        {
          name: "\u200B",
          value: "━━━━━━━━━━━━━━━━━━━━━━",
          inline: false,
        },
        {
          name: "📊 Підсумок",
          value: `**Всього предметів:** ${totalItems} шт.\n**Всього матеріалів:** ${totalMaterials} од.`,
          inline: false,
        },
      ],
      footer: {
        text: "Nord Division • Звіт складу",
      },
      timestamp: new Date().toISOString(),
    };

    console.log("Sending embed to Discord:", JSON.stringify(embed, null, 2));

    const discordResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        embeds: [embed],
      }),
    });

    if (!discordResponse.ok) {
      const errorText = await discordResponse.text();
      console.error("Discord API error:", discordResponse.status, errorText);
      throw new Error(`Discord API error: ${discordResponse.status}`);
    }

    console.log("Report sent successfully");

    return new Response(
      JSON.stringify({ success: true, message: "Звіт успішно відправлено!" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Error in send-discord-webhook:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
};

serve(handler);
