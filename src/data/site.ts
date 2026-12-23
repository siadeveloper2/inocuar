import catalog from './services.json';
import clientsData from './clients.json';

export const company = {
  name: 'INOCUAR',
  legalName: 'H&Y MUNDO SERVICIOS S.A.S.',
  phone: '573001516187',
  phoneDisplay: '+57 300 151 6187',
  email: 'emmanuellop3z93@gmail.com',
  cities: ['Medellín', 'Bogotá'],
};

export const sectors = [
  {
    name: 'Industria cárnica',
    slug: 'carnicos',
    description: 'Superficies, equipos y zonas de proceso que requieren un cuidado riguroso.',
  },
  {
    name: 'Bebidas',
    slug: 'bebidas',
    description: 'Higiene para las áreas de producción, almacenamiento y distribución.',
  },
  {
    name: 'Restaurantes',
    slug: 'restaurantes',
    description: 'Cocinas, extracción y drenajes preparados para el ritmo de cada servicio.',
  },
  {
    name: 'Hotelería',
    slug: 'hoteleria',
    description:
      'Cuidado de cocinas y áreas de apoyo para proteger la experiencia de sus huéspedes.',
  },
  {
    name: 'Transporte de alimentos',
    slug: 'transporte',
    description: 'Limpieza y desinfección de los vehículos que conectan su cadena de suministro.',
  },
  {
    name: 'Salud',
    slug: 'salud',
    description: 'Saneamiento de áreas de alimentación y servicios de apoyo institucional.',
  },
];

export const services = catalog.services;

export const clients = clientsData.clients as {
  name: string;
  logo: string;
  authorized: boolean;
}[];

export const processSteps = [
  {
    title: 'Escuchamos su operación',
    text: 'Revisamos sus espacios, necesidades y puntos críticos.',
  },
  {
    title: 'Planeamos juntos',
    text: 'Definimos el alcance, los tiempos y las condiciones de intervención.',
  },
  {
    title: 'Intervenimos con método',
    text: 'Ejecutamos el servicio según el plan acordado con su equipo.',
  },
  { title: 'Entregamos evidencia', text: 'Documentamos el trabajo y compartimos recomendaciones.' },
];

export function whatsappUrl(message = 'Hola, quiero solicitar un diagnóstico para mi empresa.') {
  return `https://wa.me/${company.phone}?text=${encodeURIComponent(message)}`;
}
