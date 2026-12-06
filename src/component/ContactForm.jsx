import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { LuArrowUpRight } from 'react-icons/lu'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const values = new FormData(form)
    const name = values.get('name').trim()
    const email = values.get('email').trim()
    const subject = values.get('subject').trim()
    const message = values.get('message').trim()

    if (name.length < 2 || !subject || message.length < 10) {
      setStatus('invalid')
      return
    }

    setStatus('sending')

    try {
      await emailjs.send('service_y38rtkb', 'template_br5y0x6', {
        from_name: name,
        from_email: email,
        subject,
        message,
        to_name: 'Tushar',
      }, { publicKey: 'NrNqwQrmUZMiJJJvB' })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-label="Send a message" aria-busy={status === 'sending'}>
      <fieldset disabled={status === 'sending'}>
        <div className="form-columns">
          <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Subject<input name="subject" required maxLength={160} /></label>
        <label>Message<textarea name="message" rows={4} required minLength={10} maxLength={5000} /></label>
        <div className="form-footer">
          <button type="submit" className="button button-primary">{status === 'sending' ? 'Sending…' : 'Send message'} <LuArrowUpRight /></button>
          <p className={`form-status status-${status}`} role="status">
            {status === 'sent' && 'Message sent. Thanks for getting in touch.'}
            {status === 'error' && 'The message couldn’t be sent. Try again or use the email link.'}
            {status === 'invalid' && 'Enter your name, a subject, and a message of at least 10 characters.'}
          </p>
        </div>
      </fieldset>
    </form>
  )
}
