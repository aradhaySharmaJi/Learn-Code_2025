export class Employee {
  constructor(
    public readonly id: number,
    public name: string,
    public department: string,
    private working: boolean = true,
  ) {}

  isWorking(): boolean {
    return this.working;
  }
}

export class EmployeeRepository {
  save(employee: Employee): void {
    // logic only (mock)
    console.log(`Employee ${employee.id} saved to database`);
  }
}

export class EmployeeReportFormatter {
  toXML(employee: Employee) {
      // logic
  }

  toCSV(employee: Employee){
    //logic
  }
}


export class EmployeeService {
  constructor(
    private repository: EmployeeRepository,
    private formatter: EmployeeReportFormatter,
  ) {}

  save(employee: Employee): void {
    this.repository.save(employee);
  }

  terminate(employee: Employee): void {
    // termination logic
  }

  generateXMLReport(employee: Employee){}

  generateCSVReport(employee: Employee){}
}
