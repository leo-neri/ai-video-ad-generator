"""Creative generation form."""

from flask_wtf import FlaskForm
from wtforms import HiddenField, SelectField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Length, ValidationError

from app.services.kie_video_models import prompt_max_for_provider


class CreativeForm(FlaskForm):
    provider = SelectField(
        "Modelo de vídeo",
        choices=[],
        validators=[DataRequired()],
    )
    prompt = TextAreaField(
        "Prompt",
        validators=[DataRequired(), Length(min=10)],
        render_kw={"rows": 8, "placeholder": "Descreva o spot: ritmo, cena, CTA, vibe…"},
    )
    media_type = HiddenField(default="VIDEO")
    submit = SubmitField("Gerar")

    def validate_prompt(self, field):
        if not field.data:
            return
        prov = self.provider.data
        mx = prompt_max_for_provider(prov)
        if len(field.data) > mx:
            raise ValidationError(f"No máximo {mx} caracteres para o modelo escolhido.")


class RetryJobForm(FlaskForm):
    """Re-submit a failed generation with the same prompt (handled server-side)."""

    submit = SubmitField("Tentar de novo")
