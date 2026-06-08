import { Request, Response } from 'express'
import { validationResult } from 'express-validator'
import Contact from '../models/Contact.js'
import { sendMail } from '../config/mailer.js'

export const submitContact = async (req: Request, res: Response): Promise<void> => {
  // 1. Check validation errors from middleware
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res.status(400).json({ success: false, errors: errors.array() })
    return
  }

  try {
    const { name, email, message } = req.body as { name: string; email: string; message: string }
    const ipAddress = req.ip

    // 2. Save to MongoDB
    const contact = await Contact.create({ name, email, message, ipAddress })

    // 3. Send email notification
    await sendMail({ name, email, message })

    // 4. Respond with success
    res.status(201).json({
      success: true,
      message: 'Message received! I will get back to you soon.',
      id: contact._id,
    })
  } catch (error) {
    console.error('Contact submission error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}
