import { Country } from '../interface/country.interface';
import { RESTCountry } from './../interface/rest-countries';


export const mapRestCountryToCountry = (restCountry: RESTCountry): Country => {
  return {
    cca3: restCountry.codes.alpha_3,
    flag: restCountry.flag.emoji,
    flagSvg: restCountry.flag.url_svg,
    name: restCountry.names.translations['spa'].common ?? 'No Spanish name',
    capital: restCountry.capitals[0]?.name ?? 'Sin capital',
    population: restCountry.population,
    region: restCountry.region,
    subRegion: restCountry.subregion
  }
}

export const mapRestCountryToCountryArray = (restCountrties: RESTCountry[]): Country[] => {
  return restCountrties.map(item => mapRestCountryToCountry(item));
}
