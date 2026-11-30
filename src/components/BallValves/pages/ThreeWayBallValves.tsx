import { Box, Typography } from '@mui/material'
import BallValvePage from '../BallValves'

const GUIDE = 'https://www.valvenok.com/news/l-port-vs-t-port-3-way-ball-valve'
const BRAND_BLUE = '#01B0F0'

// PBV-3 figures from the 3W model list (31 models). Pressure: 6,000 psig is the
// rating used across the PANAM 3-way pages; confirm with Panam Engineers before raising it.
const SPECS: [string, string][] = [
  ['Series', 'PBV-3 three-way floating ball valve'],
  ['Flow paths', 'L-port and T-port (state the bore when ordering)'],
  ['Pressure rating', '6,000 psig'],
  ['Body material', 'SS316'],
  ['Seat', 'Delrin'],
  ['Inch sizes', '1/16" to 3/4"'],
  ['Metric sizes', '3 to 18 mm tube; M20×1.5'],
  ['End connections', 'Female × female (NPT, BSPP, BSPT, metric), tube fitting, male × male'],
  ['Models', '31 configurations'],
]

export default function ThreeWayBallValves() {
  return (
    <>
      <title>3-Way Ball Valves | T-Port & L-Port | 6,000 psig | PANAM®</title>
      <meta name="description" content="PANAM® 3-way floating ball valves, T-port and L-port, rated to 6,000 psig, 1/16 to 3/4 inch and 3 to 18 mm, for diverting, mixing and selector service. SS316." />
      <meta name="keywords" content="3 way ball valve, three way ball valve, T port ball valve, L port ball valve, diverter ball valve, selector valve instrumentation, mixing valve high pressure, 6000 psi ball valve, SS316 three way valve" />
      <meta property="og:title" content="3-Way Ball Valves | T-Port & L-Port Diverter | PANAM®" />
      <meta property="og:description" content="3-way floating ball valves to 6,000 psig. T-port and L-port. Diverting, mixing and selector service." />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://www.panamvalve.com/valves/ball-valves/three-way" />
      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "3-Way Ball Valves",
          description: "PANAM® 3-way floating ball valves, T-port and L-port, rated to 6,000 psig, 1/16 to 3/4 inch and 3 to 18 mm, for diverting, mixing and selector service. SS316.",
        })}
      </script>
      <BallValvePage
        title="Three-Way Ball Valves for Diversion and Mixing Applications"
        description="T-port and L-port 3-way ball valves for flow diverting and mixing applications, rated to 6,000 psig."
        chips={["6,000 psig", "T-port / L-port", "SS316", "Material certs on request"]}
        defaultSeries={['3W']}
        intro={
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, maxWidth: 700, lineHeight: 1.7 }}>
            T-port valves can mix, split or divert but never fully shut off; L-port valves divert or select, one outlet at a time. For flow diagrams and a specification checklist, read{' '}
            <Box component="a" href={GUIDE} sx={{ color: BRAND_BLUE, fontWeight: 700 }}>
              L-port vs T-port: which 3-way ball valve do you need?
            </Box>
          </Typography>
        }
        after={
          <Box component="section" aria-labelledby="pbv3-specs" sx={{ px: { xs: 2, md: 3 }, pb: 6, maxWidth: 900 }}>
            <Typography id="pbv3-specs" variant="h5" component="h2" fontWeight={800} mb={2} sx={{ color: BRAND_BLUE }}>
              PBV-3 Specifications
            </Typography>
            <Box sx={{ borderRadius: '12px', border: '1px solid rgba(1,176,240,0.25)', bgcolor: 'background.paper', overflow: 'hidden' }}>
              <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', '& th, & td': { textAlign: 'left', px: 2, py: 1.25, borderBottom: '1px solid rgba(0,0,0,0.06)', verticalAlign: 'top' }, '& th': { width: { xs: '40%', sm: '30%' }, fontWeight: 700, bgcolor: 'rgba(1,176,240,0.05)' }, '& tr:last-of-type th, & tr:last-of-type td': { borderBottom: 0 } }}>
                <tbody>
                  {SPECS.map(([k, v]) => (
                    <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                  ))}
                </tbody>
              </Box>
            </Box>
          </Box>
        }
      />
    </>
  )
}
