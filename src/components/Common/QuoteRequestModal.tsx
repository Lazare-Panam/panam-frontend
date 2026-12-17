import { useState, type ChangeEvent, type FormEvent } from "react"
import { isAxiosError } from "axios"
import { Link as RouterLink } from "react-router-dom"
import { Box, Button, CircularProgress, Dialog, IconButton, Stack, Typography } from "@mui/material"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded"
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"
import { submitAuthenticatedEnquiry } from "../../api/authApi"
import { Field } from "../Auth/Enquiry/enquiryUi"
import { CONTACT } from "../Auth/Enquiry/enquiryTokens"
import { C, FONT, GRADIENT, SHADOW } from "../Landing2/homeTokens"
import { useUserStore } from "../store/useUserStore"
import { useFormStartTracking } from "./useFormStartTracking"
import { WHATSAPP_GREEN, whatsAppUrl } from "./whatsapp"

interface Props {
  open: boolean
  onClose: () => void
  partNumber: string
  title: string
  image: string
  specs: { label: string; value: string }[]
}

// White fields with a visible border, as the form sits on a white dialog rather than the enquiry page's card
const fieldSx = { "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: C.white, fontFamily: FONT, fontSize: "0.95rem", "& fieldset": { borderColor: C.border }, "&:hover fieldset": { borderColor: C.brand } }, "& .MuiInputBase-multiline": { py: 1.5 }, "& .MuiInputBase-inputMultiline": { py: 0 } }

const QuoteForm = ({ onClose, partNumber, title, image, specs }: Omit<Props, "open">) => {
  const { firstName, lastName, email: userEmail, isAuthenticated } = useUserStore()
  const product = `${title} (${partNumber})`
  const filled = specs.filter(s => s.value)

  const [form, setForm] = useState({
    name: `${firstName} ${lastName}`.trim(),
    email: userEmail,
    subject: `Quote request: ${product}`,
    message: [...filled.map(s => `${s.label}: ${s.value}`), "", "Quantity: ", "Delivery to: "].join("\n"),
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState<"sent" | "email" | null>(null)
  const trackFormStart = useFormStartTracking("product-quote-request")

  const set = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const fullMessage = `${form.message.trim()}\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}`
  const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(fullMessage.replace(/\n/g, "\r\n"))}`

  // The API only accepts enquiries from signed-in customers. Everyone else gets the same request
  // as a ready-written email, which they send themselves.
  const openEmail = () => {
    window.location.href = mailtoUrl
    setDone("email")
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    if (!isAuthenticated) return openEmail()

    setLoading(true)
    try {
      await submitAuthenticatedEnquiry(`${form.subject}\n\n${fullMessage}`)
      setDone("sent")
    } catch (err) {
      // The stored sign-in can outlive the server session
      if (isAxiosError(err) && err.response?.status === 401) openEmail()
      else setError(`We couldn't send your request. Please try again, or email ${CONTACT.email}.`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Box sx={{ position: "relative", px: { xs: 2.25, sm: 3.5 }, pt: { xs: 2.5, sm: 3 }, pb: 2.25, background: GRADIENT.heroBg, borderBottom: `1px solid ${C.border}` }}>
        <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", top: 12, right: 12, bgcolor: C.white, border: `1px solid ${C.border}`, "&:hover": { bgcolor: C.white, borderColor: C.brand } }}>
          <CloseRoundedIcon sx={{ fontSize: 20 }} />
        </IconButton>
        <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.brandDark }}>Request a quote</Typography>
        <Typography id="quote-request-title" component="h2" sx={{ mt: 0.5, pr: 5, fontSize: { xs: "1.35rem", sm: "1.6rem" }, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, color: C.ink }}>
          Price and lead time
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mt: 2, p: 1.25, borderRadius: "16px", bgcolor: C.white, border: `1px solid ${C.border}` }}>
          <Box component="img" src={image} alt="" sx={{ width: 56, height: 56, flex: "none", objectFit: "contain" }} />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", lineHeight: 1.35, color: C.ink }}>{title}</Typography>
            <Typography sx={{ mt: 0.25, fontSize: "0.8rem", color: C.muted, overflowWrap: "anywhere" }}>Panam · {partNumber}</Typography>
          </Box>
        </Stack>
        <Box sx={{ mt: 1.25, display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {filled
            .filter(s => s.value !== partNumber)
            .slice(0, 4)
            .map(s => (
              <Box key={s.label} component="span" sx={{ px: 1.1, py: 0.4, borderRadius: "999px", bgcolor: C.white, border: `1px solid ${C.border}`, fontSize: "0.75rem", color: C.muted }}>
                {s.label}:{" "}
                <Box component="span" sx={{ fontWeight: 700, color: C.ink }}>
                  {s.value}
                </Box>
              </Box>
            ))}
        </Box>
      </Box>

      {done ? (
        <Stack alignItems="center" spacing={1.5} role="status" sx={{ px: { xs: 2.25, sm: 3.5 }, py: 5, textAlign: "center" }}>
          <MarkEmailReadOutlinedIcon sx={{ fontSize: 44, color: C.brand }} />
          <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", color: C.ink }}>{done === "sent" ? "Quote request sent" : "One last step: press send"}</Typography>
          <Typography sx={{ color: C.muted, fontSize: "0.95rem", lineHeight: 1.6, maxWidth: 420 }}>
            {done === "sent" ? (
              "Thanks, our team will be in touch with price and lead time."
            ) : (
              <>
                Your request is ready in your email app. If it didn't open, email us at{" "}
                <Box component="a" href={mailtoUrl} sx={{ color: C.brandDark, fontWeight: 700, textTransform: "none" }}>
                  {CONTACT.email}
                </Box>{" "}
                or send it on WhatsApp.
              </>
            )}
          </Typography>
          {done === "email" && (
            <Button variant="outlined" href={whatsAppUrl(`${form.subject}\n\n${fullMessage}`)} target="_blank" rel="noopener noreferrer" startIcon={<WhatsAppIcon sx={{ color: WHATSAPP_GREEN }} />} sx={{ borderColor: WHATSAPP_GREEN, color: "#075E54", fontWeight: 700, textTransform: "none", borderRadius: "12px", px: 3 }}>
              Send on WhatsApp
            </Button>
          )}
          <Button onClick={onClose} sx={{ color: C.muted, fontWeight: 600, textTransform: "none" }}>
            Close
          </Button>
        </Stack>
      ) : (
        <Stack component="form" id="product-quote-request" onSubmit={submit} onFocusCapture={trackFormStart} spacing={1.75} sx={{ px: { xs: 2.25, sm: 3.5 }, pt: 2.5, pb: 3 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
            <Field label="Name" name="name" required value={form.name} onChange={set} autoComplete="name" placeholder="Your name" sx={fieldSx} />
            <Field label="Email" name="email" type="email" required value={form.email} onChange={set} autoComplete="email" placeholder="you@company.com" sx={fieldSx} />
          </Stack>
          <Field label="Subject" name="subject" required value={form.subject} onChange={set} sx={fieldSx} />
          <Field label="Message" name="message" required multiline minRows={6} maxRows={12} value={form.message} onChange={set} helperText="Add the quantity and delivery location for a faster quote." sx={fieldSx} />

          {error && (
            <Typography role="alert" sx={{ color: "#C62A2F", fontSize: "0.88rem", fontWeight: 600 }}>
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            endIcon={loading ? undefined : <ArrowForwardRoundedIcon />}
            sx={{ py: 1.5, borderRadius: "12px", bgcolor: C.brand, fontFamily: FONT, fontWeight: 700, fontSize: "1rem", textTransform: "none", boxShadow: "none", "&:hover": { bgcolor: C.brandDark, boxShadow: SHADOW.brand } }}>
            {loading ? <CircularProgress size={24} color="inherit" /> : "Send Quote Request"}
          </Button>
          <Typography sx={{ textAlign: "center", fontSize: "0.8rem", color: C.muted, lineHeight: 1.5 }}>
            {!isAuthenticated && "This opens your email app with the request ready to send. "}
            We use your details to respond to your enquiry. See our{" "}
            <Box component={RouterLink} to="/privacy-policy" sx={{ color: C.brandDark, fontWeight: 700, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              Privacy Policy
            </Box>
            .
          </Typography>
        </Stack>
      )}
    </>
  )
}

// "Request a quote" popup for product pages: shows what is being quoted and a short form with the
// product's specs already written into the message. The form mounts on open, so it always starts fresh.
const QuoteRequestModal = ({ open, onClose, ...product }: Props) => (
  <Dialog
    open={open}
    onClose={onClose}
    maxWidth="sm"
    fullWidth
    aria-labelledby="quote-request-title"
    slotProps={{
      paper: {
        sx: {
          border: "2px solid transparent",
          background: `linear-gradient(#fff, #fff) padding-box, linear-gradient(120deg, ${C.brand}, #A9DCF7, #6FD6F8, ${C.brandDeep}) border-box`,
          borderRadius: { xs: "20px", sm: "26px" },
          m: { xs: 1.5, sm: 4 },
          width: { xs: "calc(100% - 24px)", sm: "100%" },
          boxShadow: "0 30px 80px -20px rgba(15,34,54,0.35)",
          fontFamily: FONT,
          "& .MuiTypography-root": { fontFamily: FONT },
        },
      },
      backdrop: { sx: { bgcolor: "rgba(15,34,54,0.45)", backdropFilter: "blur(3px)" } },
    }}>
    <QuoteForm onClose={onClose} {...product} />
  </Dialog>
)

export default QuoteRequestModal
