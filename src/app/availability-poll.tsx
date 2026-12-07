import { timeSlots, type ParticipantResponse } from "../lib/availability";
import { type SubmitEvent, useState } from "react";

type AvailabilityPollProps = {
  planName: string;
};

export default function AvailabilityPoll({ planName }: AvailabilityPollProps) {
  const [responses, setResponses] = useState<ParticipantResponse[]>([]);
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get("participantName");
    const trimmedName = typeof name === "string" ? name.trim() : "";
    if (!trimmedName) {
      console.log("Enter a participant name");
      return;
    }
    const responses = fields.getAll("timeslot");
    const results = responses.filter(
      (response) => typeof response === "string",
    );
    const response = {
      id: crypto.randomUUID(),
      participantName: trimmedName,
      selectedSlotIds: results,
    };
    setResponses((previousResponses) => [...previousResponses, response]);
    event.currentTarget.reset();
  }

  return (
    <section>
      <h2>{planName}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="participant-name">Participant name</label>
        <input
          className="border border-zinc-500 rounded px-3 py-2"
          name="participantName"
          id="participant-name"
        />
        <fieldset>
          <legend>Which times work for you?</legend>
          {timeSlots.map((slot) => (
            <div key={slot.id}>
              <input
                type="checkbox"
                id={`slot-${slot.id}`}
                name="timeslot"
                value={slot.id}
              />
              <label htmlFor={`slot-${slot.id}`}>{slot.label}</label>
            </div>
          ))}
        </fieldset>
        <button type="submit">Add response</button>
      </form>
      <p> {responses.length}</p>
      <ul>
        {" "}
        {responses.map((response) => (
          <li key={response.id}>{response.participantName}</li>
        ))}
      </ul>
    </section>
  );
}
