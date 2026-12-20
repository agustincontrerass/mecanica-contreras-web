// ================================================================
// DATOS DEL TALLER: este es el archivo para editar precios y tiempos.
// Después de cambiarlo, guardar con "Commit changes" en GitHub: Vercel lo publica solo.
// ================================================================
// Número de WhatsApp con código de país, sin espacios ni "+".
const WHATSAPP = "5492945687415";
// precio: número en pesos (ej. 45000) o null para "a consultar". Los tiempos son aproximados: corregir si hace falta.
// ajuste: multiplicador por tipo de vehículo (solo se aplica si hay precio).
const SERVICIOS = [
  {id:"diag", nombre:"Diagnóstico (no sé qué tiene)", corto:"Revisamos y te decimos qué tiene y cuánto sale arreglarlo.", precio:null, tiempo:"30 a 60 min"},
  {id:"escaneo", nombre:"Escaneo computarizado", corto:"Leemos los códigos de falla y te los explicamos.", precio:null, tiempo:"30 a 45 min"},
  {id:"aceite", nombre:"Cambio de aceite y filtros", corto:"Aceite del grado que pide tu motor y filtros nuevos.", precio:null, tiempo:"45 min"},
  {id:"service", nombre:"Service completo", corto:"Fluidos, filtros, frenos, correas, luces y neumáticos.", precio:null, tiempo:"3 a 4 h"},
  {id:"optica", nombre:"Ópticas y luces", corto:"Cambio y regulación de ópticas y lámparas.", precio:null, tiempo:"1 h"},
  {id:"electr", nombre:"Electricidad del automotor", corto:"Arranque, alternador, batería, cableado y tablero.", precio:null, tiempo:"Según diagnóstico"},
  {id:"mec", nombre:"Mecánica general", corto:"Motor, frenos, embrague, tren delantero y suspensión.", precio:null, tiempo:"Según diagnóstico"},
];
const TIPOS = [
  {id:"auto", nombre:"Auto", ajuste:1},
  {id:"camioneta", nombre:"Camioneta / SUV", ajuste:1.2},
  {id:"utilitario", nombre:"Utilitario", ajuste:1.2},
  {id:"diesel", nombre:"Diésel", ajuste:1.3},
];

