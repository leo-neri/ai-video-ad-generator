"""Project (brief) forms."""

from flask_wtf import FlaskForm
from flask_wtf.file import FileAllowed, FileField
from wtforms import StringField, SubmitField, TextAreaField
from wtforms.validators import DataRequired, Length, Optional


class ProjectForm(FlaskForm):
    name = StringField("Nome do projeto", validators=[DataRequired(), Length(max=255)])
    description = TextAreaField("Descrição", validators=[Optional(), Length(max=8000)])
    brand_book = TextAreaField(
        "Brand book",
        validators=[Optional(), Length(max=50000)],
        description="Tom de voz, promessa, público, referências visuais…",
    )
    logo = FileField(
        "Logo",
        validators=[
            Optional(),
            FileAllowed(["png", "jpg", "jpeg", "webp"], "Apenas PNG, JPG ou WebP."),
        ],
    )
    submit = SubmitField("Salvar")
