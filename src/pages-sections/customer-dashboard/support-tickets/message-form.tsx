"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useSnackbar } from "notistack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import AttachFile from "@mui/icons-material/AttachFile";
import { FormProvider, TextField } from "components/form-hook";
import { createTicket } from "@/services/ticket.service";
import { uploadService } from "@/services/upload.service";

const initialValues = { message: "" };

const validationSchema = yup.object().shape({
  message: yup.string().required("پیام الزامی است")
});

interface Props {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function MessageForm({ onSuccess, onCancel }: Props) {
  const [uploadIds, setUploadIds] = useState<number[]>([]);
  const [uploading, setUploading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm({
    defaultValues: initialValues,
    resolver: yupResolver(validationSchema)
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = methods;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const result = await uploadService.uploadFile(file);
      // Note: API returns URLs but we need upload IDs for ticket creation
      // This is a limitation - we'd need the upload ID from the response
      enqueueSnackbar("فایل آپلود شد", { variant: "success" });
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || "خطا در آپلود فایل", { variant: "error" });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await createTicket({
        description: values.message,
        upload_ids: uploadIds.length > 0 ? uploadIds : undefined
      });
      enqueueSnackbar("پیام شما ارسال شد", { variant: "success" });
      reset();
      setUploadIds([]);
      onSuccess();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || "خطا در ارسال پیام", { variant: "error" });
    }
  });

  return (
    <Card elevation={0} sx={{ p: 3, mt: 2, border: "1px solid", borderColor: "grey.100" }}>
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <TextField
          rows={8}
          fullWidth
          multiline
          name="message"
          placeholder="پیام خود را بنویسید..."
          sx={{ mb: 2 }}
        />

        <Box display="flex" alignItems="center" gap={2}>
          <Button size="large" loading={isSubmitting} type="submit" color="primary" variant="contained">
            ارسال پیام
          </Button>

          <Button size="large" onClick={onCancel} variant="outlined">
            انصراف
          </Button>

          <IconButton component="label" disabled={uploading}>
            <AttachFile />
            <input type="file" hidden onChange={handleFileUpload} />
          </IconButton>
        </Box>
      </FormProvider>
    </Card>
  );
}
