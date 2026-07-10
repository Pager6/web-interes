import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

interface FeatureCardProps {
  title: string
  description: string
  accent: string
  icon: ReactNode
  href: string
}

export function FeatureCard({ title, description, accent, icon, href }: FeatureCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
      <Card sx={{ minHeight: 220, borderRadius: 4, bgcolor: 'background.paper', backdropFilter: 'blur(22px)', boxShadow: '0 30px 80px rgba(0,0,0,0.16)' }}>
        <CardActionArea component={Link} to={href} sx={{ height: '100%', p: 2 }}>
          <Box sx={{ width: 52, height: 52, borderRadius: 3, display: 'grid', placeItems: 'center', mb: 2, color: '#fff', background: accent }}>
            {icon}
          </Box>
          <CardContent sx={{ p: 0 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </motion.div>
  )
}
