# Seguridad

oversight no autentica personas: verifica la credencial que recibe, y la convierte en **permisos**. Sin `auth`, quien lo alcanza puede leer, y nada más.

```yaml
auth:
  credentials:
    ci: { adapter: token, token: "${CI_TOKEN}", grant: [read] }
    people:
      adapter: jwt
      issuer: https://id.example/
      jwks: https://id.example/.well-known/jwks.json
      audience: oversight
      permissions:
        - { when: { roles: admin }, grant: [read, control, logs, telemetry, layout, admin] }
        - { when: { roles: operator }, grant: [read, logs, telemetry], stages: { production: [read] } }
```

| Permiso | Qué deja hacer |
| --- | --- |
| `read` | Ver los servicios, su estado y cómo se relacionan |
| `logs` | Los logs de la plataforma |
| `telemetry` | Las métricas, logs, trazas y alertas de los almacenes |
| `control` | Iniciar, detener y reiniciar |
| `layout` | Acomodar los diagramas |
| `admin` | Ver y cambiar la definición. Hace falta en todos los stages |

- **Por stage:** `stages: { production: [read] }` es lo que puede hacer ahí, en lugar de su `grant`.
- **Solo algunos servicios:** `roles: [sales.seller]`, los [roles de las vistas](Views.md#roles).
- Una credencial que no se puede verificar se rechaza, también si no se pueden leer las claves del emisor.

## Qué cuidar

- **Quien tiene `control` o `admin` en oversight actúa sobre tus servicios**, por el socket de docker o por SSH. Dáselos a pocos.
- Los secretos van en variables: `${NOMBRE}`. oversight nunca dice sus valores.
- No tiene TLS: detrás de tu gateway, o en una red interna.
- `--read-only` arranca uno que nunca actúa ni escribe.
- Cada acción, quién la hizo y cómo terminó sale por su error estándar como una línea, para tus logs.
