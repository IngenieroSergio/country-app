import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";


export class CountryMapper {

  //static restCountry => country
  static mapRestCountryToCountry( restCountry: RESTCountry ): Country {
    return {
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No Spanish Name',
      capital: restCountry.capital?.join(','),
      population: restCountry.population,
      region: restCountry.region,
      subRegion:restCountry.subregion
    }
  }
    //static restCountry[] => country[]
  static mapRestCountryArrayToCountryArray( restCountry: RESTCountry[]): Country[] {
    return restCountry.map(this.mapRestCountryToCountry)
  }
}
