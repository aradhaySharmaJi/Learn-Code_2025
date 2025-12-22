interface Customer {
  customerId: number;
  companyName: string;
  contactName: string;
  country: string;
}

class CustomerRepository {
  constructor(private customers: Customer[]) {}

  findByCountry(country: string): Customer[] {
    return this.customers
      .filter(customer => customer.country.includes(country))
      .sort((first, second) => first.customerId - second.customerId);
  }

  findByCompanyName(company: string): Customer[] {
    return this.customers
      .filter(customer => customer.companyName.includes(company))
      .sort((first, second) => first.customerId - second.customerId);
  }

  findByContactName(contact: string): Customer[] {
    return this.customers
      .filter(customer => customer.contactName.includes(contact))
      .sort((first, second) => first.customerId - second.customerId);
  }
}

class CustomerCsvExporter {
  export(customers: Customer[]): string {
    return customers
      .map(
        customer =>
          `${customer.customerId},${customer.companyName},${customer.contactName},${customer.country}`,
      )
      .join('\n');
  }
}

class CustomerSearchService {
  constructor(
    private repository: CustomerRepository,
    private exporter: CustomerCsvExporter,
  ) {}

  searchByCountry(country: string): Customer[] {
    return this.repository.findByCountry(country);
  }

  searchByCompanyName(company: string): Customer[] {
    return this.repository.findByCompanyName(company);
  }

  searchByContact(contact: string): Customer[] {
    return this.repository.findByContactName(contact);
  }

  exportToCsv(customers: Customer[]): string {
    return this.exporter.export(customers);
  }
}
