"use client"

// زر إرسال يطلب تأكيداً قبل الحذف
export function ConfirmButton({ message, children, className = "btn btn-danger" }: { message: string; children: React.ReactNode; className?: string }) {
  return (
    <button type="submit" className={className} onClick={(event) => { if (!window.confirm(message)) event.preventDefault() }}>
      {children}
    </button>
  )
}
