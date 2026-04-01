import * as fs from "fs";

type RecordType = {
  id: string;
  name: string;
  value: number;
  date?: string;
  doubled_value?: number;
  squared_value?: number;
};

class FileService {
  read(filePath: string): string[] {
    if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "");
    return fs.readFileSync(filePath, "utf-8").split("\n");
  }

  write(filePath: string, data: string[]) {
    fs.writeFileSync(filePath, data.join("\n"));
  }
}

class Parser {
  parse(lines: string[]): RecordType[] {
    return lines
      .filter((l) => l.trim())
      .map((line) => {
        const [id, name, value, date] = line.split(",");
        return {
          id: id?.trim(),
          name: name?.trim(),
          value: Number(value),
          date: date?.trim(),
        };
      });
  }
}

class Validator {
  validate(records: RecordType[]) {
    const valid: RecordType[] = [];
    const errors: string[] = [];

    records.forEach((r) => {
      let isValid = true;

      if (!r.id) {
        isValid = false;
        errors.push("Missing ID");
      }

      if (!r.name) {
        isValid = false;
        errors.push(`Missing name for ${r.id}`);
      }

      if (isNaN(r.value)) {
        isValid = false;
        errors.push(`Invalid value for ${r.id}`);
      }

      if (isValid) valid.push(r);
    });

    return { valid, errors };
  }
}

class Transformer {
  constructor(private dateFormat: string) {}

  transform(records: RecordType[]): RecordType[] {
    return records.map((r) => {
      const date = r.date ? new Date(r.date) : undefined;
      return {
        ...r,
        name: r.name.toUpperCase(),
        date: date ? this.formatDate(date) : undefined,
        doubled_value: r.value * 2,
        squared_value: r.value * r.value,
      };
    });
  }

  private formatDate(date: Date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    if (this.dateFormat === "MM/dd/yyyy") return `${mm}/${dd}/${yyyy}`;
    return `${yyyy}-${mm}-${dd}`;
  }
}

class Statistics {
  calculate(records: RecordType[], errorCount: number) {
    const total = records.reduce((sum, r) => sum + r.value, 0);
    return {
      total_records: records.length,
      error_count: errorCount,
      total_value: total,
      average_value: records.length ? total / records.length : 0,
    };
  }
}

interface Exporter {
  export(records: RecordType[], filePath: string): void;
}

class JSONExporter implements Exporter {
  export(records: RecordType[], filePath: string) {
    fs.writeFileSync(filePath, JSON.stringify(records, null, 2));
  }
}

class XMLExporter implements Exporter {
  export(records: RecordType[], filePath: string) {
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<records>",
      ...records.map(
        (r) =>
          `<record>${Object.entries(r)
            .map(([k, v]) => `<${k}>${v}</${k}>`)
            .join("")}</record>`,
      ),
      "</records>",
    ];
    fs.writeFileSync(filePath, xml.join("\n"));
  }
}

class CSVExporter implements Exporter {
  export(records: RecordType[], filePath: string) {
    const lines = [
      "ID,NAME,VALUE,DATE,DOUBLED_VALUE,SQUARED_VALUE",
      ...records.map(
        (r) =>
          `${r.id},${r.name},${r.value},${r.date ?? ""},${r.doubled_value},${r.squared_value}`,
      ),
    ];
    fs.writeFileSync(filePath, lines.join("\n"));
  }
}

class ExportFactory {
  static get(format: string): Exporter {
    switch (format.toLowerCase()) {
      case "json":
        return new JSONExporter();
      case "xml":
        return new XMLExporter();
      case "csv":
        return new CSVExporter();
      default:
        throw new Error("Unsupported format");
    }
  }
}

class DataProcessor {
  private fileService = new FileService();
  private parser = new Parser();
  private validator = new Validator();
  private transformer: Transformer;
  private statistics = new Statistics();

  constructor(
    private input: string,
    private output: string,
    private config = {
      validate: true,
      transform: true,
      dateFormat: "yyyy-MM-dd",
    },
  ) {
    this.transformer = new Transformer(config.dateFormat);
  }

  process() {
    const lines = this.fileService.read(this.input);
    let records = this.parser.parse(lines);

    let errorCount = 0;

    if (this.config.validate) {
      const { valid, errors } = this.validator.validate(records);
      records = valid;
      errorCount = errors.length;
    }

    if (this.config.transform) {
      records = this.transformer.transform(records);
    }

    const stats = this.statistics.calculate(records, errorCount);

    ExportFactory.get("csv").export(records, this.output);

    return { stats, records };
  }

  export(format: string, path: string, records: RecordType[]) {
    ExportFactory.get(format).export(records, path);
  }

  filter(records: RecordType[], min: number) {
    return records.filter((r) => r.value >= min);
  }
}

function generateSampleData(filePath: string, count: number) {
  const lines: string[] = [];
  for (let i = 1; i <= count; i++) {
    const id = `ID${i.toString().padStart(4, "0")}`;
    const name = `Item${i}`;
    const value = Math.floor(Math.random() * 1000);
    const date = new Date(
      Date.now() - Math.floor(Math.random() * 365) * 86400000,
    )
      .toISOString()
      .split("T")[0];
    lines.push(`${id},${name},${value},${date}`);
  }
  fs.writeFileSync(filePath, lines.join("\n"));
}

const input = "input.csv";
const output = "output.csv";

generateSampleData(input, 50);

const processor = new DataProcessor(input, output, {
  validate: true,
  transform: true,
  dateFormat: "MM/dd/yyyy",
});

const { records, stats } = processor.process();

processor.export("json", "output.json", records);
processor.export("xml", "output.xml", records);

const filtered = processor.filter(records, 100);

console.log(stats);
console.log("Filtered:", filtered.length);
