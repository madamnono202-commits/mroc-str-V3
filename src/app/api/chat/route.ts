import { NextRequest, NextResponse } from "next/server";
import { chatWithBot } from "@/lib/ai-engine";

const SITE_CONTEXT = `
Zidni Store - Premiere plateforme e-commerce marocaine
- Services: Boutiques en ligne, Livraison Express, Marketing Digital, Design & Branding, Applications Mobiles, Conseil Strategique
- Livraison: 2-4 jours grandes villes, 4-7 jours autres villes. Express 24h disponible
- Paiement: A la livraison (COD), cartes bancaires, virements, CashPlus, Wafacash
- Retour: Gratuit sous 7 jours
- Plans: Essentiel (2,900 DH/mois), Professionnel (5,900 DH/mois), Entreprise (sur mesure)
- Contact: WhatsApp +212 600 000 000, Email contact@zidnistore.ma, Tel +212 522 000 000
- Horaires: Lun-Sam 9h-18h
- Adresse: 123 Boulevard Mohammed V, Casablanca, Maroc
- Plus de 500 clients, 50 villes, 10000+ commandes, 98% satisfaction
`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history = [], language = "fr" } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const response = await chatWithBot(message, history, SITE_CONTEXT, language);

    return NextResponse.json({ response, success: true });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        response: "Desole, une erreur est survenue. Contactez-nous via WhatsApp: +212 600 000 000",
        success: false,
      },
      { status: 500 }
    );
  }
}
