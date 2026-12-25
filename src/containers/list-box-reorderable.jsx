import React, { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  restrictToParentElement,
  restrictToVerticalAxis,
} from "@dnd-kit/modifiers";
import { CSS } from "@dnd-kit/utilities";
import OutlineButton from "./outline-button";
import { sortArrayOfObjects } from "./utils/sort";
import { titleCase, hyphenCase } from "./utils/convert";

// A list of entities, sorted by their `order`, that can be reordered by dragging
// their handles (or with the keyboard: focus a handle, Space, arrow keys, Space).
//
// Pass `onReorder` to make the list reorderable. It's called after a drop with the
// entities in their new order, each with its `order` set to its new index. The list
// shows the new order straight away and keeps it until `entities` changes, so save
// it and pass the saved entities back. Without `onReorder` (or with only one
// entity) there are no handles.
export default function ListBoxReorderable(props) {
  const {
    entityName,
    entityNamePlural: entityNamePluralArgument,
    entities,
    clickDelete,
    clickAdd,
    onReorder,
    displayFunction,
    displayProperty,
    style,
    highlight = false,
  } = props;
  const entityNamePlural = entityNamePluralArgument || `${entityName}s`;

  // the order after a drop, shown until the parent passes new entities
  const [reordered, setReordered] = useState(null);
  const [previousEntities, setPreviousEntities] = useState(entities);
  if (entities !== previousEntities) {
    setPreviousEntities(entities);
    setReordered(null);
  }
  const sortedEntities = reordered || sortArrayOfObjects(entities, "order");
  const reorderable = Boolean(onReorder) && sortedEntities.length > 1;

  const sensors = useSensors(
    // starts on press, so the row highlights and the cursor changes straight away
    // (only the handle starts a drag, so clicks elsewhere aren't affected)
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // the grabbing cursor everywhere, not only over the handle, while dragging
  const dragStart = () => document.body.classList.add("handy-dragging");
  const stopDragging = () => document.body.classList.remove("handy-dragging");

  const dragEnd = ({ active, over }) => {
    stopDragging();
    if (!over || active.id === over.id) return;
    const newEntities = arrayMove(
      sortedEntities,
      sortedEntities.findIndex((entity) => entity.id === active.id),
      sortedEntities.findIndex((entity) => entity.id === over.id),
    ).map((entity, order) => ({ ...entity, order }));
    setReordered(newEntities);
    onReorder(newEntities);
  };

  const display = (entity) =>
    displayProperty ? entity[displayProperty] : displayFunction(entity);

  return (
    <>
      <div style={style}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis, restrictToParentElement]}
          onDragStart={dragStart}
          onDragEnd={dragEnd}
          onDragCancel={stopDragging}
          // its screen-reader instructions and announcements are <div>s, which
          // can't go inside a <ul>
          accessibility={{ container: document.body }}
        >
          <SortableContext
            items={sortedEntities.map((entity) => entity.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul data-test={hyphenCase(entityNamePlural)}>
              {sortedEntities.map((entity) => (
                <Item
                  key={entity.id}
                  entity={entity}
                  text={display(entity)}
                  reorderable={reorderable}
                  highlight={highlight}
                  clickDelete={clickDelete}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
        <OutlineButton
          text={`Add ${titleCase(entityName)}`}
          onClick={() => {
            clickAdd();
          }}
        />
      </div>
      <style jsx>{`
        ul {
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding: 11px;
          border: 1px solid #e4e9ed;
          border-radius: 5px;
          margin-bottom: 15px;
        }
        :global(body.handy-dragging),
        :global(body.handy-dragging *) {
          cursor: grabbing !important;
        }
      `}</style>
    </>
  );
}

function Item({ entity, text, reorderable, highlight, clickDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: entity.id, disabled: !reorderable });

  const classes = [highlight && "highlight", isDragging && "dragging"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <li
        ref={setNodeRef}
        className={classes || undefined}
        style={{ transform: CSS.Translate.toString(transform), transition }}
        data-id={entity.id}
      >
        {text}
        {reorderable && (
          <div
            ref={setActivatorNodeRef}
            className="handle"
            aria-label={`Drag to reorder ${text}`}
            {...attributes}
            {...listeners}
          ></div>
        )}
        <div
          className="x-gray-circle"
          onClick={() => {
            clickDelete(entity.id);
          }}
          data-id={entity.id}
        ></div>
      </li>
      <style jsx>{`
        li {
          padding: 4px;
          position: relative;
          border-radius: 3px;
        }
        li.highlight:hover {
          background-color: #f5f5f5;
        }
        li.dragging {
          z-index: 1;
          background-color: #ced8f6;
        }
        .x-gray-circle {
          display: inline-block;
          position: absolute;
          right: 4px;
          background-size: contain;
          width: 17px;
          height: 17px;
          cursor: pointer;
        }
        .handle {
          display: inline-block;
          position: absolute;
          right: 30px;
          background-position: 50%;
          background-size: 17px;
          background-repeat: no-repeat;
          width: 17px;
          height: 17px;
          cursor: grab;
          touch-action: none;
        }
        li.dragging .handle {
          cursor: grabbing;
        }
      `}</style>
    </>
  );
}
