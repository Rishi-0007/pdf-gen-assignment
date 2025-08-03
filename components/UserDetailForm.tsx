"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { User, Mail, Phone, Briefcase, FileText, Eye } from "lucide-react";

import { formSchema, UserFormData } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UserDetailForm() {
  const router = useRouter();
  const form = useForm<UserFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      position: "",
      description: "",
    },
  });

  const handlePreview = (data: UserFormData) => {
    const queryString = new URLSearchParams(data).toString();
    router.push(`/preview?${queryString}`);
  };

  // const handleDownload = (data: UserFormData) => {
  //   generateAndDownloadPdf(data);
  // };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-3xl font-bold text-foreground">
            Add Your details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handlePreview)}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <User className="absolute left-3 h-5 w-5 text-muted-foreground" />
                        <Input
                          placeholder="e.g. John Doe"
                          {...field}
                          className="pl-10"
                        />
                      </div>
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
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <Mail className="absolute left-3 h-5 w-5 text-muted-foreground" />
                        <Input
                          placeholder="e.g. johndoe@gmail.com"
                          {...field}
                          className="pl-10"
                        />
                      </div>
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
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <Phone className="absolute left-3 h-5 w-5 text-muted-foreground" />
                        <Input
                          placeholder="e.g. (220) 222-20002"
                          {...field}
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Position</FormLabel>
                    <FormControl>
                      <div className="relative flex items-center">
                        <Briefcase className="absolute left-3 h-5 w-5 text-muted-foreground" />
                        <Input
                          placeholder="e.g. Junior Front end Developer"
                          {...field}
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                        <Textarea
                          placeholder="e.g. Work experiences"
                          {...field}
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button type="submit" className="btn-custom">
                  <Eye className="mr-2 h-4 w-4" /> View PDF
                </Button>
                {/* <Button
                  type="button"
                  onClick={form.handleSubmit(handleDownload)}
                  className="w-full"
                  variant="secondary"
                >
                  <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button> */}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
