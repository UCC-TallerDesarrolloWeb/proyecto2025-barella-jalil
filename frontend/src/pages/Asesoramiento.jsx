import { useEffect, useState } from "react";
import { crearConsulta } from "@/api/consultas";

/* Regex reutilizables */
const RE_SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;
const RE_LETRAS_NUM = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9\s-]+$/;
const RE_EMAIL = /^\S+@\S+\.\S+$/;
const RE_PATENTE = /^(?:[A-Z]{3}\d{3}|[A-Z]{2}\d{3}[A-Z]{2})$/; // ABC123 o AA123BB

/**
 * Copia todas las propiedades de un objeto en uno nuevo (sin usar spread).
 * @param {Object} obj - objeto a copiar
 * @returns {Object} copia del objeto
 */
const copiarObjeto = (obj) => {
  const copia = {};
  for (const clave in obj) {
    copia[clave] = obj[clave];
  }
  return copia;
};

/**
 * Estado inicial del formulario de asesoramiento.
 * @type {Object}
 */

const initial = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  marca: "",
  modelo: "",
  patente: "",
  uso: "",
  mejoras: [],
  importacion: "",
};

/* Opciones de mejoras deseadas */
const OPCIONES_MEJORAS = [
  ["mecanicas", "Mecánicas"],
  ["esteticas", "Estéticas"],
  ["audio", "De audio"],
  ["iluminacion", "De iluminación"],
];

/* Campos de texto de "Información Personal" */
const CAMPOS_PERSONALES = [
  { name: "nombre", label: "Nombre *", autoComplete: "given-name" },
  { name: "apellido", label: "Apellido *", autoComplete: "family-name" },
  { name: "email", label: "Email *", type: "email", autoComplete: "email" },
  { name: "telefono", label: "Teléfono (10 dígitos) *", maxLength: 10, placeholder: "3511234567" },
];

/* Campos de texto de "Información del Vehículo" */
const CAMPOS_VEHICULO = [
  { name: "marca", label: "Marca *" },
  { name: "modelo", label: "Modelo *" },
  { name: "patente", label: "Patente *", placeholder: "ABC123 o AA123BB" },
];

/**
 * Página de "Solicitar Asesoramiento".
 * Implementa:
 * - Formulario controlado con useState
 * - Validación en vivo y al enviar
 * - Persistencia parcial en localStorage (prefill)
 * - Envío al mock API (json-server)
 * @returns {JSX.Element}
 */

const Asesoramiento = () => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // { texto, tipo } o null

  useEffect(() => {
    const saved = localStorage.getItem("asesoramiento_prefill");
    if (saved) {
      try {
        const datosGuardados = JSON.parse(saved);
        setForm((f) => {
          const nuevo = copiarObjeto(f);
          for (const clave in datosGuardados) {
            nuevo[clave] = datosGuardados[clave];
          }
          return nuevo;
        });
      } catch (e) {
        console.error("Error al leer datos guardados", e);
      }
    }
  }, []);

  /**
   * Valida un campo y devuelve el mensaje de error ("" si está bien).
   * @param {string} name - Nombre del campo.
   * @param {string|string[]} value - Valor del campo.
   * @returns {string}
   */
  const validateField = (name, value) => {
    const v = (value || "").toString().trim();
    switch (name) {
      case "nombre":
      case "apellido":
      case "marca":
        if (!v) return "Requerido";
        if (!RE_SOLO_LETRAS.test(v)) return "Sólo letras y espacios";
        return "";

      case "email":
        if (!v) return "Requerido";
        if (!RE_EMAIL.test(v)) return "Email inválido";
        return "";

      case "telefono":
        if (v.length !== 10) return "Deben ser exactamente 10 dígitos";
        return "";

      case "modelo":
        if (!v) return "Requerido";
        if (!RE_LETRAS_NUM.test(v)) return "Sólo letras, números, espacios o -";
        return "";

      case "patente": {
        const pat = v.replace(/\s+/g, "");
        if (!pat) return "Requerido";
        if (!RE_PATENTE.test(pat)) return "Formato: ABC123 o AA123BB";
        return "";
      }

      case "uso":
        if (!v) return "Seleccioná un uso";
        return "";

      case "importacion":
        if (!v) return "Contanos qué te gustaría importar";
        return "";

      case "mejoras":
        if (!value || value.length === 0) return "Elegí al menos una opción";
        return "";

      default:
        return "";
    }
  };

  /**
   * Valida todo el formulario y devuelve un objeto de errores por campo.
   * @param {Object} data - Datos actuales del formulario.
   * @returns {Record<string,string>} Mapa campo->mensaje de error.
   */
  const validateAll = (data) => {
    const e = {};
    for (const k in initial) {
      const msg = validateField(k, data[k]);
      if (msg) e[k] = msg;
    }
    return e;
  };

  /* Recalcula el error de un solo campo */
  const actualizarError = (name, value) => {
    setErrors((er) => {
      const nuevo = copiarObjeto(er);
      nuevo[name] = validateField(name, value);
      return nuevo;
    });
  };

  /* --- Handlers --- */

  /* Sirve para todos los campos, incluidos los checkboxes de mejoras */
  const onChange = (e) => {
    const name = e.target.name;
    let value = e.target.value;

    // Normalizaciones por campo
    if (name === "telefono") value = value.replace(/\D/g, "").slice(0, 10);
    if (name === "patente") value = value.toUpperCase();
    if (name === "mejoras") {
      value = e.target.checked
        ? form.mejoras.concat(value)
        : form.mejoras.filter((m) => m !== value);
    }

    // Si el usuario vuelve a completar el formulario, ocultamos el cartel anterior
    setStatus(null);

    setForm((f) => {
      const nuevo = copiarObjeto(f);
      nuevo[name] = value;
      return nuevo;
    });
    if (touched[name]) actualizarError(name, value);
  };

  const onBlur = (e) => {
    const name = e.target.name;
    setTouched((t) => {
      const nuevo = copiarObjeto(t);
      nuevo[name] = true;
      return nuevo;
    });
    actualizarError(name, form[name]);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    // marcar todos como tocados y validar
    const todosTocados = {};
    for (const k in initial) todosTocados[k] = true;
    setTouched(todosTocados);

    const eObj = validateAll(form);
    setErrors(eObj);
    if (Object.keys(eObj).length) return;

    const confirmado = confirm("¿Estás seguro de enviar la consulta?");
    if (!confirmado) return;

    try {
      await crearConsulta(form);
      localStorage.setItem(
        "asesoramiento_prefill",
        JSON.stringify({ email: form.email, telefono: form.telefono })
      );
      setStatus({ texto: "✅ Consulta enviada. ¡Te contactamos a la brevedad!", tipo: "success" });
      setForm(initial);
      setErrors({});
      setTouched({});
    } catch {
      setStatus({ texto: "❌ No se pudo enviar. Probá de nuevo.", tipo: "error" });
    }
  };

  /* Helper para clases de error */
  const cls = (name) => errors[name] ? "input error" : "input";

  return (
    <main className="asesoramiento-main">
      <section className="hero-asesoramiento">
        <div className="container">
          <h1>SOLICITAR ASESORAMIENTO</h1>
          <p>Completá el formulario y nos contactaremos a la brevedad</p>
        </div>
      </section>

      <section className="formulario-asesoramiento">
        <div className="container">
          <form className="formulario" onSubmit={onSubmit} noValidate>
            {/* --- Información Personal --- */}
            <div className="form-seccion">
              <h2>Información Personal</h2>

              {CAMPOS_PERSONALES.map((campo) => (
                <div className="form-group" key={campo.name}>
                  <label htmlFor={campo.name}>{campo.label}</label>
                  <input
                    id={campo.name} name={campo.name} type={campo.type || "text"}
                    value={form[campo.name]} onChange={onChange} onBlur={onBlur}
                    className={cls(campo.name)}
                    autoComplete={campo.autoComplete}
                    maxLength={campo.maxLength}
                    placeholder={campo.placeholder}
                  />
                  {errors[campo.name] && <span className="error-message">{errors[campo.name]}</span>}
                </div>
              ))}
            </div>

            {/* --- Información del Vehículo --- */}
            <div className="form-seccion">
              <h2>Información del Vehículo</h2>

              {CAMPOS_VEHICULO.map((campo) => (
                <div className="form-group" key={campo.name}>
                  <label htmlFor={campo.name}>{campo.label}</label>
                  <input
                    id={campo.name} name={campo.name}
                    value={form[campo.name]} onChange={onChange} onBlur={onBlur}
                    className={cls(campo.name)}
                    placeholder={campo.placeholder}
                  />
                  {errors[campo.name] && <span className="error-message">{errors[campo.name]}</span>}
                </div>
              ))}

              <div className="form-group">
                <label htmlFor="uso">Uso principal *</label>
                <select
                  id="uso" name="uso" value={form.uso}
                  onChange={onChange} onBlur={onBlur}
                  className={cls("uso")}
                >
                  <option value="">Seleccionar uso</option>
                  <option value="urbano">Urbano</option>
                  <option value="rural">Rural</option>
                  <option value="ruta">Ruta</option>
                </select>
                {errors.uso && <span className="error-message">{errors.uso}</span>}
              </div>
            </div>

            {/* --- Mejoras Deseadas --- */}
            <div className="form-seccion">
              <h2>Mejoras Deseadas</h2>

              <div className="form-group">
                <label>Me gustaría mejoras en:</label>
                <div className="checkbox-group">
                  {OPCIONES_MEJORAS.map((opcion) => (
                    <label key={opcion[0]} className="checkbox-label">
                      <input
                        type="checkbox" name="mejoras" value={opcion[0]}
                        checked={form.mejoras.includes(opcion[0])}
                        onChange={onChange}
                        onBlur={onBlur}
                      />{" "}
                      {opcion[1]}
                    </label>
                  ))}
                </div>
                {errors.mejoras && <span className="error-message">{errors.mejoras}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="importacion">Importación de accesorios *</label>
                <textarea
                  id="importacion" name="importacion" value={form.importacion}
                  onChange={onChange} onBlur={onBlur}
                  className={cls("importacion")}
                  placeholder="Describí qué accesorios te gustaría importar..."
                />
                {errors.importacion && <span className="error-message">{errors.importacion}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-asesoramiento">Enviar formulario</button>
              {status && (
                <p className={"form-status form-status--" + status.tipo} aria-live="polite">
                  {status.texto}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Asesoramiento;
