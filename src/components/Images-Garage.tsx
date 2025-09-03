import avatar from '../assets/ldi-garage/ldi-garage-logo.jpg';

import meetTheTeam from '../assets/ldi-garage/team.jpg';
import dryIceTreatment from '../assets/ldi-garage/dry-ice-treatment.png';
import garage1 from '../assets/ldi-garage/garage-sample.jpg';
import garage2 from '../assets/ldi-garage/garage-sample-2.jpg';
import garage3 from '../assets/ldi-garage/garage-sample-3.jpg';
import garage4 from '../assets/ldi-garage/garage-sample-4.jpg';
import dunes from '../assets/ai-generated/dunes.png';
import carSchema from '../assets/ai-generated/car-schema.png';
import dunesCar from '../assets/ai-generated/dunes-car.png';
import dunesCar2 from '../assets/ai-generated/dunes-car-2.png';
import maps from '../assets/ldi-garage/maps.png';

const _Images = {
  MeetTheTeam: meetTheTeam,
  Avatar: avatar,
  DryIceTreatment: dryIceTreatment,
  Garage1: garage1,
  Garage2: garage2,
  Garage3: garage3,
  Garage4: garage4,
  Dunes: dunes,
  DunesCar: dunesCar,
  DunesCar2: dunesCar2,
  Maps: maps,
  CarSchema: carSchema
};
export const Images: { [key: string]: string } & typeof _Images = _Images;
