import { Button, type ButtonProps } from "@mui/material"
import { alpha } from "@mui/material/styles"
import WhatsAppIcon from "@mui/icons-material/WhatsApp"
import { WHATSAPP_GREEN, whatsAppUrl } from "./whatsapp"

interface Props {
  // What the customer is asking about, e.g. the part number. Written into the WhatsApp message.
  product: string
  size?: ButtonProps["size"]
  sx?: ButtonProps["sx"]
}

// Opens a WhatsApp chat with the product already in the message. Used on product pages and in the product tables.
const AskOnWhatsAppButton = ({ product, size, sx }: Props) => (
  <Button
    variant="outlined"
    size={size}
    href={whatsAppUrl(`Hi Panam Valve, I have an enquiry about ${product}.`)}
    target="_blank"
    rel="noopener noreferrer"
    // Table rows expand and collapse on click
    onClick={e => e.stopPropagation()}
    startIcon={<WhatsAppIcon sx={{ color: WHATSAPP_GREEN }} />}
    sx={[
      {
        borderColor: WHATSAPP_GREEN,
        // WhatsApp's dark teal: the bright green is too pale to read as text on a light background
        color: "#075E54",
        fontWeight: 700,
        textTransform: "none",
        borderRadius: "6px",
        whiteSpace: "nowrap",
        "&:hover": { bgcolor: alpha(WHATSAPP_GREEN, 0.08) },
      },
      ...(Array.isArray(sx) ? sx : [sx]),
    ]}>
    Ask on WhatsApp
  </Button>
)

export default AskOnWhatsAppButton
