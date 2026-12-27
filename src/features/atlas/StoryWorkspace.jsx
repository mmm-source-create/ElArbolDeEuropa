// The story card: over the tree and the map, or beside Europe's long page, which scrolls.
export default function StoryWorkspace({active,over,children}) {
 return <div className={active?`story-workspace${over?' is-over':''}`:undefined}>{children}</div>;
}
