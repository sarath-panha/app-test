import { z } from "zod";

export const patientSchema = z.object({
  id: z.string(),
  patientCode: z.string(), // ✅ Add patientCode
  name: z.string().min(1, "ឈ្មោះជាប់ត្រូវការ"),
  dateOfBirth: z.date(),
  gender: z.enum(["ប្រុស", "ស្រី", "ផ្សេងទៀត"]),
  phone: z.string().min(1, "លេខទូរស័ព្ទជាប់ត្រូវការ"),
  email: z
    .string()
    .email("អ៊ីមែលមិនត្រឹមត្រូវ")
    .nullable()
    .optional()
    .or(z.literal("")),
  address: z.string().nullable().optional(),
  category: z.enum(["ថ្មី", "ធម្មតា", "VIP"]),
  status: z.enum(["សកម្ម", "អសកម្ម", "រង់ចាំ"]),
  dentistId: z.string().nullable().optional(),
  lastVisited: z.date().nullable().optional(),
  notes: z.string().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Patient = z.infer<typeof patientSchema>;

export const patientFormSchema = patientSchema.omit({
  id: true,
  patientCode: true, // ✅ Auto-generated, not in form
  createdAt: true,
  updatedAt: true,
});

export type PatientFormValues = z.infer<typeof patientFormSchema>;

// Filter options
export const genders = [
  { label: "ប្រុស", value: "ប្រុស" },
  { label: "ស្រី", value: "ស្រី" },
  { label: "ផ្សេងទៀត", value: "ផ្សេងទៀត" },
];

export const categories = [
  { label: "ថ្មី", value: "ថ្មី" },
  { label: "ធម្មតា", value: "ធម្មតា" },
  { label: "VIP", value: "VIP" },
];

export const statuses = [
  { label: "សកម្ម", value: "សកម្ម" },
  { label: "អសកម្ម", value: "អសកម្ម" },
  { label: "រង់ចាំ", value: "រង់ចាំ" },
];
