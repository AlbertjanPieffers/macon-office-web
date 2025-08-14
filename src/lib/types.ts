export type Product = {
  index?: number;
  _id?: string;
  Name?: string;
  FileName?: string;
  Profile?: string;
  Length?: number;
  FullPath?: string;
  Data1?: string; Data2?: string; Data3?: string; Data4?: string;
  Data5?: string; Data6?: string; Data7?: string; Data8?: string;
  Data9?: string; Data10?: string; Data11?: string; Data12?: string | boolean;
};

export type Batch = {
  index?: number;
  Data1?: string;
  Data2: string;
  Data3: string;
  Data4?: string; Data5?: string; Data6?: string; Data7?: string;
  Data8?: string; Data9?: string; Data10?: string; Data11?: string;
  Data12?: boolean;
  FullPath?: string;
};
