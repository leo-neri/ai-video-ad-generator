"""Generation job — provider-agnostic creative render task."""

from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import DateTime, Enum, ForeignKey, String, Text, Uuid
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.extensions import db
from app.models.enums import JobStatus, MediaType

_job_status_enum = Enum(
    JobStatus,
    values_callable=lambda x: [e.value for e in JobStatus],
    native_enum=False,
    name="job_status",
)
_media_type_enum = Enum(
    MediaType,
    values_callable=lambda x: [e.value for e in MediaType],
    native_enum=False,
    name="media_type",
)


class GenerationJob(db.Model):
    __tablename__ = "generation_jobs"

    id: Mapped[UUID] = mapped_column(Uuid(as_uuid=True), primary_key=True, default=uuid4)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    project_id: Mapped[int] = mapped_column(ForeignKey("projects.id", ondelete="CASCADE"), index=True)
    media_type: Mapped[MediaType] = mapped_column(
        _media_type_enum, nullable=False, default=MediaType.VIDEO
    )
    provider: Mapped[str] = mapped_column(String(64), nullable=False, default="kie_grok_tv")
    prompt: Mapped[str] = mapped_column(Text, nullable=False)
    reference_file_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    status: Mapped[JobStatus] = mapped_column(
        _job_status_enum, nullable=False, default=JobStatus.PENDING, index=True
    )
    provider_task_id: Mapped[str | None] = mapped_column(String(128), nullable=True, index=True)
    output_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    user = relationship("User", back_populates="generation_jobs")
    project = relationship("Project", back_populates="generation_jobs")
