/**
 * @summary Represents a University entity from the Hipo Labs API.
 * @author Mathias (u202314898)
 */
export class University {
  private _name: string;
  private _domains: string[];
  private _webPages: string[];
  private _country: string;
  private _alphaTwoCode: string;

  /**
   * @summary Creates an empty university placeholder.
   * @remarks The application layer fills this entity after hydration.
   */
  constructor() {
    this._name = '';
    this._domains = [];
    this._webPages = [];
    this._country = '';
    this._alphaTwoCode = '';
  }

  get name(): string { return this._name; }
  set name(value: string) { this._name = value; }

  get domains(): string[] { return this._domains; }
  set domains(value: string[]) { this._domains = value; }

  get webPages(): string[] { return this._webPages; }
  set webPages(value: string[]) { this._webPages = value; }

  get country(): string { return this._country; }
  set country(value: string) { this._country = value; }

  get alphaTwoCode(): string { return this._alphaTwoCode; }
  set alphaTwoCode(value: string) { this._alphaTwoCode = value; }

  /**
   * @summary Returns the first domain of the university.
   */
  get primaryDomain(): string { return this._domains[0] ?? ''; }

  /**
   * @summary Returns the first web page of the university.
   */
  get primaryWebPage(): string { return this._webPages[0] ?? ''; }

  /**
   * @summary Returns the Clearbit logo URL for the university.
   */
  get logoUrl(): string {
    return `https://www.google.com/s2/favicons?domain=${this.primaryDomain}&sz=128`;
  }
}
