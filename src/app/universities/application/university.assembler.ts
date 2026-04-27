import {UniversityResource} from '../infrastructure/university.response';
import {University} from '../domain/university.entity';

export class UniversityAssembler {

  toEntityFromResource(resource: UniversityResource): University {
    const university = new University();
    university.name = resource.name;
    university.domains = resource.domains;
    university.webPages = resource.web_pages
    university.country = resource.country;
    university.alphaTwoCode = resource.alpha_two_code
    return university;
  }

  toEntitiesFromResponse(resources: UniversityResource[]): University[] {
    return resources.map(r => this.toEntityFromResource(r));
  }

}
