import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createEvent, getEvent } from '../lib/api.js';
import './CreatorCreateEvent.css';
import { useEventStore } from '../state/EventStore.jsx';

function PhysicalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="29"
      height="29"
      viewBox="0 0 29 29"
      fill="none"
    >
      <path
        d="M12 23.6975V19.6799C12 18.1408 13.1938 16.929 14.9601 16.2384C13.8517 15.8255 12.6522 15.5999 11.4 15.5999C9.13218 15.5999 7.03721 16.3401 5.34346 17.5919C6.39841 20.5852 8.8953 22.8983 12 23.6975ZM22.6553 19.303C22.1835 18.663 20.605 17.9999 18.6 17.9999C16.1927 17.9999 14.4 18.9559 14.4 19.6799V23.9999C17.9106 23.9999 20.9812 22.1154 22.6553 19.303ZM11.46 13.7999C12.9511 13.7999 14.16 12.591 14.16 11.0999C14.16 9.60873 12.9511 8.3999 11.46 8.3999C9.96886 8.3999 8.76003 9.60873 8.76003 11.0999C8.76003 12.591 9.96886 13.7999 11.46 13.7999ZM18.6 14.9999C19.9255 14.9999 21 13.9254 21 12.5999C21 11.2744 19.9255 10.1999 18.6 10.1999C17.2745 10.1999 16.2 11.2744 16.2 12.5999C16.2 13.9254 17.2745 14.9999 18.6 14.9999ZM14.4 26.3999C7.7726 26.3999 2.40002 21.0273 2.40002 14.3999C2.40002 7.77248 7.7726 2.3999 14.4 2.3999C21.0274 2.3999 26.4 7.77248 26.4 14.3999C26.4 21.0273 21.0274 26.3999 14.4 26.3999Z"
        fill="#151B23"
      />
    </svg>
  );
}

function VirtualIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="29"
      height="29"
      viewBox="0 0 29 29"
      fill="none"
    >
      <path
        d="M16.8 21.6001V24.0001L19.2 25.2001V26.4001H9.60002L9.59569 25.2044L12 24.0001V21.6001H3.59018C2.93288 21.6001 2.40002 21.0614 2.40002 20.3911V4.80907C2.40002 4.14138 2.9464 3.6001 3.59018 3.6001H25.2099C25.8672 3.6001 26.4 4.1388 26.4 4.80907V20.3911C26.4 21.0588 25.8537 21.6001 25.2099 21.6001H16.8ZM4.80002 16.8001V19.2001H24V16.8001H4.80002Z"
        fill="#F70D0D"
      />
    </svg>
  );
}

function BannerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="39"
      height="39"
      viewBox="0 0 39 39"
      fill="none"
    >
      <path
        d="M4.84578 29.0739C4.8457 28.9696 4.8457 28.862 4.8457 28.7511V10.0145C4.8457 8.20527 4.8457 7.29998 5.1978 6.60895C5.50751 6.00111 6.00135 5.50727 6.6092 5.19756C7.30023 4.84546 8.20551 4.84546 10.0147 4.84546H28.7513C30.5605 4.84546 31.4647 4.84546 32.1557 5.19756C32.7636 5.50727 33.2583 6.00111 33.568 6.60895C33.9197 7.29931 33.9197 8.2035 33.9197 10.0092V28.7557C33.9197 29.5392 33.9197 30.1526 33.891 30.6525M4.84578 29.0739C4.84703 30.6703 4.8673 31.506 5.1978 32.1547C5.50751 32.7625 6.00135 33.258 6.6092 33.5677C7.29955 33.9195 8.20374 33.9195 10.0094 33.9195H28.7568C30.5625 33.9195 31.4654 33.9195 32.1557 33.5677C32.7636 33.258 33.2583 32.7625 33.568 32.1547C33.7671 31.7638 33.8535 31.3049 33.891 30.6525M4.84578 29.0739L12.5471 20.0891L12.5493 20.0866C13.2324 19.2897 13.5745 18.8906 13.9802 18.7468C14.3367 18.6204 14.7258 18.6234 15.0804 18.7547C15.4846 18.9043 15.8212 19.308 16.4946 20.1159L20.8091 25.2934C21.4324 26.0413 21.7458 26.4174 22.1264 26.5684C22.4621 26.7016 22.8323 26.7166 23.1786 26.6143C23.5729 26.498 23.92 26.151 24.614 25.4569L25.4169 24.654C26.1236 23.9474 26.4769 23.5943 26.8768 23.4789C27.2281 23.3775 27.6036 23.3993 27.9415 23.5388C28.3262 23.6977 28.6383 24.0866 29.2625 24.867L33.891 30.6525M33.891 30.6525L33.9197 30.6884M24.2284 14.5368C23.3363 14.5368 22.6132 13.8136 22.6132 12.9216C22.6132 12.0295 23.3363 11.3064 24.2284 11.3064C25.1204 11.3064 25.8436 12.0295 25.8436 12.9216C25.8436 13.8136 25.1204 14.5368 24.2284 14.5368Z"
        stroke="#C1CAD5"
        strokeWidth="1.93827"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const eventTypes = [
  {
    id: 'physical',
    title: 'Physical Event',
    description: 'In person attendees at a physical location',
    type: 'physical',
    Icon: PhysicalIcon,
  },
  {
    id: 'virtual',
    title: 'Virtual Event',
    description: 'Attendees join online via zoom, meet, etc',
    type: 'virtual',
    Icon: VirtualIcon,
  },
];

function CreatorCreateEvent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateEventAndSync } = useEventStore();
  const stateEventId = location.state?.eventId;
  const isEditMode = Boolean(stateEventId);
  const eventId = stateEventId || null;
  const [selectedType, setSelectedType] = useState('physical');
  const [selectedCategory, setSelectedCategory] = useState('meetups');
  const [description, setDescription] = useState('');
  const [form, setForm] = useState({
    title: '',
    venue: '',
    price: '0',
    date: '',
    startTime: '',
    endTime: '',
    coverImage: '',
  });
  const [coverImageFile, setCoverImageFile] = useState(null);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [initialSnapshot, setInitialSnapshot] = useState(null);

  const toDateInput = (value) => {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };

  const toTimeInput = (value) => {
    if (!value) return '';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(11, 16);
  };

  const inferType = (evt) => {
    const tag = evt?.tags?.[0]?.toLowerCase();
    if (tag === 'virtual' || evt?.type === 'virtual') return 'virtual';
    return 'physical';
  };
  const inferCategory = (evt) => {
    const tags = (evt?.tags || []).map((tag) => tag?.toLowerCase());
    if (tags.includes('tech')) return 'tech';
    if (tags.includes('cultural')) return 'cultural';
    if (tags.includes('meetups')) return 'meetups';
    return 'meetups';
  };

  useEffect(() => {
    if (!stateEventId) return;
    async function loadEvent() {
      try {
        const evt = await getEvent(stateEventId);
        const type = inferType(evt);
        const category = inferCategory(evt);
        const nextForm = {
          title: evt.title || '',
          venue: evt.venue || '',
          price: evt.price != null ? String(evt.price) : '0',
          date: toDateInput(evt.startDateTime),
          startTime: toTimeInput(evt.startDateTime),
          endTime: toTimeInput(evt.endDateTime),
          coverImage: evt.coverImage || '',
        };
        setSelectedType(type);
        setSelectedCategory(category);
        setDescription(evt.description || '');
        setForm(nextForm);
        setCoverImageFile(null);
        setInitialSnapshot({
          selectedType: type,
          selectedCategory: category,
          description: evt.description || '',
          form: nextForm,
        });
      } catch (err) {
        console.error('Failed to load event', err);
        setError('Failed to load event details');
      }
    }
    loadEvent();
  }, [stateEventId]);

  const isDirty = useMemo(() => {
    if (!initialSnapshot) return false;
    const snapshot = {
      selectedType,
      selectedCategory,
      description,
      form,
    };
    return JSON.stringify(snapshot) !== JSON.stringify(initialSnapshot);
  }, [description, form, initialSnapshot, selectedCategory, selectedType]);

  const update = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleCreate = async () => {
    setError('');
    const nextErrors = {};
    if (!form.title) nextErrors.title = 'Event title is required';
    if (!form.venue) nextErrors.venue = 'Event address/link is required';
    if (form.price === '') nextErrors.price = 'Entry ticket price is required';
    if (!selectedCategory) nextErrors.category = 'Event category is required';
    if (!form.date) nextErrors.date = 'Event date is required';
    if (!form.startTime) nextErrors.startTime = 'Start time is required';
    if (!form.endTime) nextErrors.endTime = 'End time is required';
    if (!description) nextErrors.description = 'Description is required';
    if (!coverImageFile && !form.coverImage) {
      nextErrors.coverImage = 'Upload an image or provide a URL';
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setError('Please fix the highlighted fields');
      return;
    }
    try {
      const start = new Date(`${form.date}T${form.startTime}`);
      const end = form.endTime
        ? new Date(`${form.date}T${form.endTime}`)
        : null;
      const priceValue = Math.max(0, Number.parseFloat(form.price || '0') || 0);
      const payload = new FormData();
      payload.append('title', form.title);
      payload.append('venue', form.venue);
      payload.append('startDateTime', start.toISOString());
      if (end) payload.append('endDateTime', end.toISOString());
      payload.append('description', description);
      const categoryTag =
        selectedCategory[0].toUpperCase() + selectedCategory.slice(1);
      payload.append(
        'tags',
        selectedType === 'physical' ? 'Physical' : 'Virtual'
      );
      payload.append('tags', categoryTag);
      payload.append('price', priceValue.toString());
      payload.append('isFree', priceValue === 0 ? 'true' : 'false');
      payload.append('status', 'published');
      if (coverImageFile) {
        payload.append('coverImageFile', coverImageFile);
      } else if (form.coverImage) {
        payload.append('coverImage', form.coverImage);
      }
      const created = await createEvent(payload);
      localStorage.setItem('lastCreatedEvent', JSON.stringify(created));
      navigate('/creator/create/success', { state: { event: created } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create event');
    }
  };

  const handleSave = async () => {
    if (!eventId) return;
    setError('');
    const nextErrors = {};
    if (!form.title) nextErrors.title = 'Event title is required';
    if (!form.venue) nextErrors.venue = 'Event address/link is required';
    if (form.price === '') nextErrors.price = 'Entry ticket price is required';
    if (!selectedCategory) nextErrors.category = 'Event category is required';
    if (!form.date) nextErrors.date = 'Event date is required';
    if (!form.startTime) nextErrors.startTime = 'Start time is required';
    if (!form.endTime) nextErrors.endTime = 'End time is required';
    if (!description) nextErrors.description = 'Description is required';
    if (!coverImageFile && !form.coverImage) {
      nextErrors.coverImage = 'Upload an image or provide a URL';
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setError('Please fix the highlighted fields');
      return;
    }
    try {
      const start = new Date(`${form.date}T${form.startTime}`);
      const end = form.endTime
        ? new Date(`${form.date}T${form.endTime}`)
        : null;
      const priceValue = Math.max(0, Number.parseFloat(form.price || '0') || 0);
      const payload = new FormData();
      payload.append('title', form.title);
      payload.append('venue', form.venue);
      payload.append('startDateTime', start.toISOString());
      if (end) payload.append('endDateTime', end.toISOString());
      payload.append('description', description);
      const categoryTag =
        selectedCategory[0].toUpperCase() + selectedCategory.slice(1);
      payload.append(
        'tags',
        selectedType === 'physical' ? 'Physical' : 'Virtual'
      );
      payload.append('tags', categoryTag);
      payload.append('price', priceValue.toString());
      payload.append('isFree', priceValue === 0 ? 'true' : 'false');
      if (coverImageFile) {
        payload.append('coverImageFile', coverImageFile);
      } else if (form.coverImage) {
        payload.append('coverImage', form.coverImage);
      }
      await updateEventAndSync(eventId, payload);
      navigate(`/events/${eventId}?viewer=creator&owner=true`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update event');
    }
  };

  return (
    <section className="create-page">
      <div className="creator-top-row">
        <div className="creator-tabs">
          <button
            type="button"
            className="tab-pill tab-create tab-active"
            onClick={() => navigate('/creator/create')}
          >
            <span className="plus-icon" aria-hidden="true">
              +
            </span>
            {isEditMode ? 'Edit Event' : 'Create Event'}
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/home')}
          >
            Home
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/registrations')}
          >
            Registrations
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/analytics')}
          >
            Analytics
          </button>
        </div>
      </div>

      <div className="create-section">
        <h3>{isEditMode ? 'Edit Event' : 'Create New Event'}</h3>
        <div className="event-type-grid">
          {eventTypes.map((type) => {
            const active = selectedType === type.id;
            const Icon = type.Icon;
            return (
              <button
                key={type.id}
                type="button"
                className={`event-type-card ${type.type} ${
                  active ? 'active' : ''
                }`}
                onClick={() => setSelectedType(type.id)}
              >
                <div className="type-icon" aria-hidden="true">
                  <Icon />
                </div>
                <div>
                  <h4>{type.title}</h4>
                  <p>{type.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="create-section">
        <h4 className="subheading">Enter Event details</h4>
        <p className="eyebrow-desc">
          Create your {selectedType} event by providing the details below
        </p>

        <div className="banner-upload">
          <label className="banner-dropzone">
            {form.coverImage ? (
              <img
                src={form.coverImage}
                alt="Event banner preview"
                className="banner-fill"
              />
            ) : (
              <div className="banner-placeholder">
                <div className="banner-icon" aria-hidden="true">
                  <BannerIcon />
                </div>
                <span>Upload event banner</span>
              </div>
            )}
            <input
              type="file"
              accept=".jpg,.jpeg,.png"
              hidden
              required={!form.coverImage}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setCoverImageFile(file);
                  setFieldErrors((prev) => ({ ...prev, coverImage: '' }));
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setForm((prev) => ({ ...prev, coverImage: reader.result }));
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </label>
          <label className="form-field">
            <span className="field-label">Or paste an image URL</span>
            <input
              type="url"
              placeholder="https://your-image.jpg"
              value={form.coverImage}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, coverImage: e.target.value }));
                if (e.target.value) {
                  setCoverImageFile(null);
                  setFieldErrors((prev) => ({ ...prev, coverImage: '' }));
                }
              }}
              required={!coverImageFile}
            />
            {fieldErrors.coverImage && (
              <span className="field-error">{fieldErrors.coverImage}</span>
            )}
          </label>
          <p className="banner-hint">
            Upload a JPEG or PNG file. Images with a 2:1 ratio look the best in
            the default theme. Image size should be less than 2 MB
          </p>
        </div>

        <form className="event-form">
          <div className="form-columns">
            <div className="form-left">
              <div className="form-field">
                <label>
                  Event Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter event title"
                  value={form.title}
                  onChange={(e) => {
                    update('title', e.target.value);
                    if (e.target.value) {
                      setFieldErrors((prev) => ({ ...prev, title: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.title && (
                  <span className="field-error">{fieldErrors.title}</span>
                )}
              </div>

              <div className="form-field">
                <label>
                  {selectedType === 'virtual'
                    ? 'Meeting link'
                    : 'Event Address'}{' '}
                  <span className="required">*</span>
                </label>
                <input
                  type="text"
                  placeholder={
                    selectedType === 'virtual'
                      ? 'Enter meeting link or webinar link'
                      : 'Enter event address'
                  }
                  value={form.venue}
                  onChange={(e) => {
                    update('venue', e.target.value);
                    if (e.target.value) {
                      setFieldErrors((prev) => ({ ...prev, venue: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.venue && (
                  <span className="field-error">{fieldErrors.venue}</span>
                )}
              </div>

              <div className="form-field">
                <label>
                  Event type <span className="required">*</span>
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    if (e.target.value) {
                      setFieldErrors((prev) => ({ ...prev, category: '' }));
                    }
                  }}
                  required
                >
                  <option value="meetups">Meetups</option>
                  <option value="tech">Tech</option>
                  <option value="cultural">Cultural</option>
                </select>
                {fieldErrors.category && (
                  <span className="field-error">{fieldErrors.category}</span>
                )}
              </div>

              <div className="form-field">
                <label>
                  Date <span className="required">*</span>
                </label>
                <input
                  type="date"
                  className="icon-input"
                  placeholder="Date *"
                  value={form.date}
                  onChange={(e) => {
                    update('date', e.target.value);
                    if (e.target.value) {
                      setFieldErrors((prev) => ({ ...prev, date: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.date && (
                  <span className="field-error">{fieldErrors.date}</span>
                )}
              </div>

              <div className="form-inline">
                <div className="form-field">
                  <label>
                    Start time <span className="required">*</span>
                  </label>
                  <input
                    type="time"
                    className="icon-input"
                    placeholder="Start time *"
                    value={form.startTime}
                    onChange={(e) => {
                      update('startTime', e.target.value);
                      if (e.target.value) {
                        setFieldErrors((prev) => ({ ...prev, startTime: '' }));
                      }
                    }}
                    required
                  />
                  {fieldErrors.startTime && (
                    <span className="field-error">{fieldErrors.startTime}</span>
                  )}
                </div>
                <div className="form-field">
                  <label>
                    End time <span className="required">*</span>
                  </label>
                  <input
                    type="time"
                    className="icon-input"
                    placeholder="End time *"
                    value={form.endTime}
                    onChange={(e) => {
                      update('endTime', e.target.value);
                      if (e.target.value) {
                        setFieldErrors((prev) => ({ ...prev, endTime: '' }));
                      }
                    }}
                    required
                  />
                  {fieldErrors.endTime && (
                    <span className="field-error">{fieldErrors.endTime}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="form-right">
              <div className="form-field price-field">
                <label>
                  Entry ticket price (USD) <span className="required">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => {
                    update('price', e.target.value);
                    if (e.target.value !== '') {
                      setFieldErrors((prev) => ({ ...prev, price: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.price && (
                  <span className="field-error">{fieldErrors.price}</span>
                )}
              </div>
              <div className="form-field textarea-field">
                <label>
                  Describe your event <span className="required">*</span>
                </label>
                <textarea
                  placeholder="Describe your event *"
                  maxLength={150}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (e.target.value) {
                      setFieldErrors((prev) => ({ ...prev, description: '' }));
                    }
                  }}
                  required
                />
                {fieldErrors.description && (
                  <span className="field-error">{fieldErrors.description}</span>
                )}
                <div className="char-count">{description.length}/150 words</div>
              </div>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          {isEditMode ? (
            <div className="form-actions">
              <button
                type="button"
                className="pill ghost create-submit"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="pill primary create-submit"
                onClick={handleSave}
                disabled={!isDirty}
              >
                Save
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="pill primary create-submit"
              onClick={handleCreate}
            >
              Create Event
            </button>
          )}
        </form>
      </div>
    </section>
  );
}

export default CreatorCreateEvent;
