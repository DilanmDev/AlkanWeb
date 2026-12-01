async function radarTerremotos() {
  const url = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";

  try {
    console.log("🌍 Conectando a la red mundial de sismógrafos (USGS)...\n");
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    const sismos = datos.features; // Lista con todos los sismos reales del último día

    // 1. Buscar el sismo MÁS FUERTE del planeta en las últimas 24h
    const masFuerte = [...sismos].sort((a, b) => b.properties.mag - a.properties.mag)[0];

    console.log("🚨 TOTAL SISMOS (M 2.5+) EN LAS ÚLTIMAS 24 HORAS: " + sismos.length);
    console.log("================================================================");
    console.log("💥 EL MÁS FUERTE DEL PLANETA HOY:");
    console.log("   Magnitud : " + masFuerte.properties.mag + " | " + masFuerte.properties.place);
    console.log("   Tsunami  : " + (masFuerte.properties.tsunami === 1 ? "🌊 ALERTA ACTIVA" : "Sin alerta"));
    console.log("================================================================\n");

    // 2. Mostrar los 5 más recientes
    console.log("📡 ÚLTIMOS 5 SISMOS REGISTRADOS EN VIVO:");
    sismos.slice(0, 5).forEach((sismo, i) => {
      const mag = sismo.properties.mag.toFixed(1);
      const lugar = sismo.properties.place;
      const hora = new Date(sismo.properties.time).toLocaleTimeString("es-CO", { timeZone: "America/Bogota" });
      const [lon, lat, profundidad] = sismo.geometry.coordinates;

      const alerta = mag >= 5.0 ? "🔴 FUERTE" : mag >= 4.0 ? "🟠 MODERADO" : "🟡 LEVE";

      console.log("\n" + (i + 1) + ". " + alerta + " — Magnitud " + mag);
      console.log("   Lugar       : " + lugar);
      console.log("   Hora (Col)  : " + hora);
      console.log("   Profundidad : " + profundidad.toFixed(1) + " km");
      console.log("   Epicentro   : https://www.google.com/maps?q=" + lat + "," + lon);
    });

  } catch (error) {
    console.log("❌ Error conectando al radar sísmico:", error.message);
  }
}

radarTerremotos();