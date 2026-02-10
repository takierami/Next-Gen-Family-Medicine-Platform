import { Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function TrustBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-slate-blue-600 to-sage-green-600 text-white rounded-full text-sm shadow-lg"
    >
      <Shield className="w-4 h-4" />
      <span className="font-medium">256-bit Encryption</span>
    </motion.div>
  );
}
