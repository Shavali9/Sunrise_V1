export type Hospital = {
  id: string
  town: string
  ml: string
  district: string
  note: string
  address?: string
  phone?: string
  tel?: string
  nabh?: boolean
  hue: [string, string]
}

export const hospitals: Hospital[] = [
  { id: 'kochi', town: 'Kochi', ml: 'കൊച്ചി', district: 'Kakkanad, Ernakulam', note: 'Flagship hospital · NABH accredited', address: 'Seaport–Airport Road, Kakkanad, Kochi 682 030', phone: '+91 484 266 0000', tel: '+914842660000', nabh: true, hue: ['#00849D', '#062A33'] },
  { id: 'calicut', town: 'Calicut', ml: 'കോഴിക്കോട്', district: 'Kozhikode', note: 'Multi-speciality hospital', hue: ['#F7A600', '#B45F00'] },
  { id: 'erattupetta', town: 'Erattupetta', ml: 'ഈരാറ്റുപേട്ട', district: 'Kottayam', note: 'Multi-speciality hospital', phone: '+91 91889 16855', tel: '+919188916855', hue: ['#006B80', '#0B3A45'] },
  { id: 'changaramkulam', town: 'Changaramkulam', ml: 'ചങ്ങരംകുളം', district: 'Malappuram', note: 'Multi-speciality hospital', hue: ['#F7A600', '#C8102E'] },
  { id: 'kulanada', town: 'Kulanada', ml: 'കുളനട', district: 'Pathanamthitta', note: 'Multi-speciality hospital', phone: '+91 92490 95953', tel: '+919249095953', hue: ['#FFCC00', '#F7A600'] },
  { id: 'kanhangad', town: 'Kanhangad', ml: 'കാഞ്ഞങ്ങാട്', district: 'Kasaragod', note: 'Multi-speciality hospital', hue: ['#0B3A45', '#00849D'] },
]
