// İstemci taraflı form doğrulama. Giriş, kayıt, adres ve ödeme formlarında kullanılır.
import type { FormErrors, ValidationRule } from '~/types'

type Rules<T> = Partial<Record<keyof T, ValidationRule[]>>

// ---- Hazır kurallar (hata mesajı ya da true döndürür) ----
const asText = (v: unknown): string => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '')

export const rules = {
  required:
    (msg = 'Bu alan zorunludur.'): ValidationRule =>
    (v) =>
      (typeof v === 'boolean' ? v : asText(v).length > 0) || msg,
  email:
    (msg = 'Geçerli bir e-posta adresi girin.'): ValidationRule =>
    (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(asText(v)) || msg,
  minLength:
    (n: number, msg?: string): ValidationRule =>
    (v) =>
      asText(v).length >= n || msg || `En az ${n} karakter olmalıdır.`,
  maxLength:
    (n: number, msg?: string): ValidationRule =>
    (v) =>
      asText(v).length <= n || msg || `En fazla ${n} karakter olabilir.`,
  phone:
    (msg = 'Telefon 05XX XXX XX XX biçiminde olmalıdır.'): ValidationRule =>
    (v) =>
      /^0?5\d{9}$/.test(asText(v).replace(/\D/g, '')) || msg,
  digits:
    (n: number, msg?: string): ValidationRule =>
    (v) =>
      new RegExp(`^\\d{${n}}$`).test(asText(v).replace(/\s/g, '')) || msg || `${n} haneli olmalıdır.`,
  password:
    (msg = 'Şifre en az 8 karakter, bir harf ve bir rakam içermelidir.'): ValidationRule =>
    (v) =>
      /^(?=.*[A-Za-zÇĞİÖŞÜçğıöşü])(?=.*\d).{8,}$/.test(asText(v)) || msg,
  sameAs:
    (other: () => unknown, msg = 'Değerler eşleşmiyor.'): ValidationRule =>
    (v) =>
      v === other() || msg,
  /** Luhn algoritması ile kart numarası kontrolü */
  cardNumber:
    (msg = 'Geçerli bir kart numarası girin.'): ValidationRule =>
    (v) => {
      const d = asText(v).replace(/\s/g, '')
      if (!/^\d{16}$/.test(d)) return msg
      let sum = 0
      for (let i = 0; i < 16; i++) {
        let n = Number(d[15 - i])
        if (i % 2 === 1) {
          n *= 2
          if (n > 9) n -= 9
        }
        sum += n
      }
      return sum % 10 === 0 || msg
    },
  /** AA/YY biçimi ve geçmiş tarih kontrolü */
  expiry:
    (msg = 'Son kullanma tarihi AA/YY biçiminde ve ileri bir tarih olmalıdır.'): ValidationRule =>
    (v) => {
      const m = /^(\d{2})\/(\d{2})$/.exec(asText(v))
      if (!m) return msg
      const month = Number(m[1])
      const year = 2000 + Number(m[2])
      if (month < 1 || month > 12) return msg
      const now = new Date()
      return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1) || msg
    },
}

export function useFormValidation<T extends object>(form: T, schema: Rules<T>) {
  const errors = ref<FormErrors<T>>({}) as Ref<FormErrors<T>>

  function validateField(field: keyof T): boolean {
    const fieldRules = schema[field] ?? []
    for (const rule of fieldRules) {
      const result = rule(form[field])
      if (result !== true) {
        errors.value = { ...errors.value, [field]: result }
        return false
      }
    }
    const next = { ...errors.value }
    delete next[field]
    errors.value = next
    return true
  }

  /** Tüm alanları doğrular; hepsi geçerliyse true */
  function validate(): boolean {
    let ok = true
    for (const field of Object.keys(schema) as (keyof T)[]) {
      if (!validateField(field)) ok = false
    }
    return ok
  }

  function reset(): void {
    errors.value = {}
  }

  const isValid = computed(() => Object.keys(errors.value).length === 0)

  return { errors, validate, validateField, reset, isValid }
}
