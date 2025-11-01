"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon, Cross2Icon } from "@radix-ui/react-icons";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import {
  Patient,
  PatientFormValues,
  patientFormSchema,
} from "@/lib/data/schema";

interface PatientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  patient?: Patient;
}

interface Dentist {
  id: string;
  name: string;
}

export function PatientFormDialog({
  open,
  onOpenChange,
  patient,
}: PatientFormDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [dentists, setDentists] = useState<Dentist[]>([]);
  const [loadingDentists, setLoadingDentists] = useState(true);

  const form = useForm<PatientFormValues>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: patient
      ? {
          name: patient.name,
          dateOfBirth: new Date(patient.dateOfBirth),
          gender: patient.gender,
          phone: patient.phone,
          email: patient.email || "",
          address: patient.address || "",
          category: patient.category,
          status: patient.status,
          dentistId: patient.dentistId || "",
          lastVisited: patient.lastVisited
            ? new Date(patient.lastVisited)
            : undefined,
          notes: patient.notes || "",
        }
      : {
          name: "",
          dateOfBirth: new Date(),
          gender: "ប្រុស",
          phone: "",
          email: "",
          address: "",
          category: "ធម្មតា",
          status: "សកម្ម",
          dentistId: "",
          lastVisited: undefined,
          notes: "",
        },
  });

  // Fetch dentists when dialog opens
  useEffect(() => {
    if (open) {
      fetchDentists();
    }
  }, [open]);

  async function fetchDentists() {
    try {
      setLoadingDentists(true);
      console.log("🔍 Fetching dentists from API...");

      const response = await fetch("/api/dentists");
      console.log("📡 Response status:", response.status);

      if (response.ok) {
        const data = await response.json();
        console.log("✅ Dentists loaded:", data.length, "dentists");
        console.log("📋 Dentists data:", data);
        setDentists(data);

        if (data.length === 0) {
          toast.info(
            "មិនមានទន្តពេទ្យក្នុងប្រព័ន្ធ។ សូមបន្ថែមទន្តពេទ្យជាមុនសិន។"
          );
        }
      } else {
        const error = await response.json();
        console.error("❌ API error:", error);
        toast.error("មានបញ្ហាក្នុងការទាញយកទិន្នន័យទន្តពេទ្យ");
      }
    } catch (error) {
      console.error("❌ Fetch error:", error);
      toast.error("មានបញ្ហាក្នុងការទាញយកទិន្នន័យទន្តពេទ្យ");
    } finally {
      setLoadingDentists(false);
    }
  }

  async function onSubmit(data: PatientFormValues) {
    setIsLoading(true);

    try {
      const url = patient ? `/api/patients/${patient.id}` : "/api/patients";
      const method = patient ? "PATCH" : "POST";

      // Convert empty dentistId to null
      const payload = {
        ...data,
        dentistId: data.dentistId || null,
        email: data.email || null,
        address: data.address || null,
        notes: data.notes || null,
      };

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to save patient");
      }

      toast.success(
        patient
          ? "អ្នកជំងឺត្រូវបានកែប្រែដោយជោគជ័យ"
          : "អ្នកជំងឺត្រូវបានបង្កើតដោយជោគជ័យ"
      );

      form.reset();
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      console.error("Error saving patient:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "មានបញ្ហាក្នុងការរក្សាទុកអ្នកជំងឺ"
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {patient ? "កែប្រែអ្នកជំងឺ" : "បង្កើតអ្នកជំងឺថ្មី"}
          </DialogTitle>
          <DialogDescription>
            បំពេញព័ត៌មានអ្នកជំងឺខាងក្រោម។ ចុច​រក្សា​ទុក​នៅពេល​ដែល​អ្នក​បញ្ចប់។
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ឈ្មោះអ្នកជំងឺ *</FormLabel>
                    <FormControl>
                      <Input placeholder="បញ្ចូលឈ្មោះ" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Date of Birth */}
              <FormField
                control={form.control}
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>ថ្ងៃខែឆ្នាំកំណើត *</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>ជ្រើសរើសកាលបរិច្ឆេទ</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Gender */}
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ភេទ *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="ជ្រើសរើសភេទ" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ប្រុស">ប្រុស</SelectItem>
                        <SelectItem value="ស្រី">ស្រី</SelectItem>
                        <SelectItem value="ផ្សេងទៀត">ផ្សេងទៀត</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Phone */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>លេខទូរស័ព្ទ *</FormLabel>
                    <FormControl>
                      <Input placeholder="012 345 678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>អ៊ីមែល</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="example@email.com"
                        {...field}
                        value={field.value ?? ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Dentist - FIXED */}
              <FormField
                control={form.control}
                name="dentistId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ទន្តពេទ្យ</FormLabel>
                    <div className="flex gap-2">
                      <Select
                        onValueChange={field.onChange}
                        value={field.value || undefined}
                        disabled={loadingDentists}
                      >
                        <FormControl>
                          <SelectTrigger className="flex-1">
                            <SelectValue
                              placeholder={
                                loadingDentists
                                  ? "កំពុងផ្ទុក..."
                                  : "ជ្រើសរើសទន្តពេទ្យ"
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {dentists.map((dentist) => (
                            <SelectItem key={dentist.id} value={dentist.id}>
                              {dentist.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {field.value && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => field.onChange("")}
                          className="shrink-0"
                          title="សម្អាត"
                        >
                          <Cross2Icon className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ប្រភេទ *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="ជ្រើសរើសប្រភេទ" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ថ្មី">ថ្មី</SelectItem>
                        <SelectItem value="ធម្មតា">ធម្មតា</SelectItem>
                        <SelectItem value="VIP">VIP</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Status */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ស្ថានភាព *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="ជ្រើសរើសស្ថានភាព" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="សកម្ម">សកម្ម</SelectItem>
                        <SelectItem value="អសកម្ម">អសកម្ម</SelectItem>
                        <SelectItem value="រង់ចាំ">រង់ចាំ</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Last Visited */}
              <FormField
                control={form.control}
                name="lastVisited"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>ចូលមើលចុងក្រោយ</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>ជ្រើសរើសកាលបរិច្ឆេទ</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value ?? undefined}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>អាសយដ្ឋាន</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="បញ្ចូលអាសយដ្ឋាន"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Notes */}
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>កំណត់ចំណាំ</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="បញ្ចូលកំណត់ចំណាំបន្ថែម..."
                      className="resize-none"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                បោះបង់
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "កំពុងរក្សាទុក..." : "រក្សាទុក"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
