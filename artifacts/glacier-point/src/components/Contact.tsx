import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useSendContactMessage } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  phone: z.string().min(7, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      address: "",
      service: "",
      message: "",
    },
  });

  const { mutate: sendMessage, isPending } = useSendContactMessage();

  function onSubmit(values: z.infer<typeof formSchema>) {
    const { address, ...rest } = values;
    const messageWithAddress = `${rest.message}\n\nMailing Address: ${address}`;
    sendMessage(
      { data: { ...rest, message: messageWithAddress } },
      {
        onSuccess: () => {
          toast({
            title: "Message Sent",
            description: "Your message has been sent. We will be in touch shortly.",
          });
          form.reset();
        },
        onError: (error) => {
          toast({
            variant: "destructive",
            title: "Error",
            description: error.data?.error ?? error.message ?? "Failed to send message.",
          });
        },
      }
    );
  }

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="mb-10">
              <h2 className="text-[#00263E] font-serif text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Initiate Contact
              </h2>
              <div className="h-1 w-20 bg-[#0097A9]"></div>
              <p className="mt-6 text-gray-600 text-lg">
                Engage our technical teams to discuss your next critical operation. Global reach begins here.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#0097A9] mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-[#00263E] uppercase tracking-wider text-sm mb-2">Global Headquarters</h4>
                  <p className="text-gray-600">2 Broadway<br/>New York, NY 10004</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-[#0097A9] mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-[#00263E] uppercase tracking-wider text-sm mb-2">Arctic Operations</h4>
                  <p className="text-gray-600">2121 Peger Rd<br/>Fairbanks, AK 99709</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-[#0097A9] shrink-0" />
                <p className="text-gray-600 font-medium">(774) 564-8357</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-[#0097A9] shrink-0" />
                <p className="text-gray-600 font-medium">support@glacierpointengineering.online</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 shadow-xl border border-gray-100">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Full name" className="rounded-none border-gray-300 focus-visible:ring-[#0097A9]" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" className="rounded-none border-gray-300 focus-visible:ring-[#0097A9]" {...field} data-testid="input-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Organization" className="rounded-none border-gray-300 focus-visible:ring-[#0097A9]" {...field} data-testid="input-company" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="(555) 000-0000" className="rounded-none border-gray-300 focus-visible:ring-[#0097A9]" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Mailing Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Street, City, State, ZIP" className="rounded-none border-gray-300 focus-visible:ring-[#0097A9]" {...field} data-testid="input-address" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Service Interest</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-none border-gray-300 focus:ring-[#0097A9]" data-testid="select-service">
                            <SelectValue placeholder="Select a capability" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="subsea">Subsea Engineering</SelectItem>
                          <SelectItem value="rov">Remotely Operated Vehicles</SelectItem>
                          <SelectItem value="asset">Asset Integrity</SelectItem>
                          <SelectItem value="project">Project Management</SelectItem>
                          <SelectItem value="pipeline">Pipeline Services</SelectItem>
                          <SelectItem value="survey">Marine Survey</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[#00263E] font-bold uppercase text-xs tracking-wider">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Project details..."
                          className="rounded-none border-gray-300 focus-visible:ring-[#0097A9] min-h-[120px]"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full rounded-none bg-[#00263E] hover:bg-[#0097A9] text-white py-6 text-sm font-bold tracking-widest uppercase transition-colors"
                  data-testid="button-submit"
                >
                  {isPending ? "Sending..." : "Transmit Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
