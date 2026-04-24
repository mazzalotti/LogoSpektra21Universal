import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class Globals{

  // ovo je napravljen JSON da se svi kontakt podaci menjaju na jednom mestu
  public kontakt_data = {
    naziv: 'Logopedski centar LogoSpektra',
    adresa: 'Omladinskih brigada 96, lamela A, stan 4',
    mesto: '11070 Beograd, Novi Beograd',
    adrese: [
      {
        naziv: 'Novi Beograd',
        adresa: 'Omladinskih brigada 96, lamela A, stan 4',
        mesto: '11070 Beograd, Novi Beograd',
      },
      {
        naziv: 'Mirijevo',
        adresa: 'Mirijevski bulevar 86',
        mesto: '11160 Beograd',
      }
    ],
    telefoni: [
      '+381 60 3363 637',
      '+381 63 248 247',
    ],
    email: 'logospektratim@gmail.com',
    instagram: 'https://www.instagram.com/logospektra/',
    fb: 'https://www.facebook.com/logospektra'
  }

  constructor(
    
  ) {
    
  }

}
