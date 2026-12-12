import React from "react";
import DetailPage, { Card, Prose, Figure, FigureGrid, BulletList, StepGrid } from "../../components/DetailPage";
import filesView from "../../assets/images/gitfiler/files_view.png";
import startScreen from "../../assets/images/gitfiler/start_screen.png";
import layersView from "../../assets/images/gitfiler/layers_view.png";

const parts = [
  { name: "Fetch", text: "Downloads a repo from GitHub, or from the jsDelivr mirror when GitHub's rate limit is hit, or opens a folder on your computer. Files are cached in the browser, so a repo opens fast the second time." },
  { name: "Parse", text: "A tokenizer and hand-written parsers for 26 languages find the functions, classes, imports and calls in every file. Then it works out which function each call goes to, even across languages, like Python calling C++ through pybind11." },
  { name: "Map", text: "Folders, files and functions can each be switched on, in any mix, plus a Layers view for one function or file. ELK lays out the boxes and the lines are routed through the gaps between them." },
  { name: "Explore", text: "Panels for files, libraries, file types and insights, plus search, undo and touch controls for phones. Any map exports to SVG, PNG, Mermaid, Graphviz DOT, JSON or a Markdown report." },
];

const limitations = [
  "The analysis is static and rule-based, not a compiler. Calls made through dynamic dispatch, reflection or generated code can be missed or only marked as probable.",
  "Without a token, GitHub allows about 60 API requests an hour from one connection. Private repos and heavy use need a GitHub token in Settings.",
  "By default it parses at most 6,000 files and skips files over 1 MB, along with vendored and generated folders.",
];

function GitFiler() {
  return (
    <DetailPage title="GitFiler"
      stack="JavaScript · HTML · CSS · SVG · ELK (elkjs) · Web Workers · IndexedDB · GitHub REST API · Static analysis"
      links={[
        { label: "Try it live", href: "https://lhosk.github.io/GitFiler/#repo=lhosk/EUSTASS" },
        { label: "View on GitHub", href: "https://github.com/lhosk/GitFiler" },
      ]}>
      <Card label="Overview">
        <Prose>
          <p>A browser app that turns any GitHub repository into an interactive map of its folders, files and functions, and the links between them. Paste owner/repo or a GitHub URL, or open a folder on your computer, and it downloads the code, parses it and lays it out as a diagram you can pan, zoom, drag and edit.</p>
          <p>I got the idea from GitDiagram, which turns a repo into a diagram. It showed too much at once, its structure didn't match how I think about a codebase, and one fixed diagram couldn't show the same code from different angles. GitFiler lets you choose what's on the map (just folders, files inside folders, every function, or one function and what it depends on, layer by layer) and move between views without losing your place.</p>
          <p>It's a personal project in plain JavaScript: an index.html, the scripts and one stylesheet. The only outside code is the ELK layout engine.</p>
        </Prose>
      </Card>
      <Card label="What I built">
        <StepGrid steps={parts} />
      </Card>
      <Card label="Screenshots">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Figure src={filesView} maxHeight="600px"
            alt="Files view: each file inside its folder, with the links between them"
            caption="Files view: each file inside its folder, with the includes, calls and Python bindings between them" />
          <FigureGrid min={420}>
            <Figure src={startScreen} alt="The GitFiler start screen"
              caption="Start screen: paste a repo, try an example or open a folder on your computer" />
            <Figure src={layersView} alt="Layers view of spectrum.cpp"
              caption="Layers view: spectrum.cpp in the middle, what it uses to the right, what uses it to the left" />
          </FigureGrid>
        </div>
      </Card>
      <Card label="Limitations">
        <BulletList items={limitations} />
      </Card>
    </DetailPage>
  );
}
export default GitFiler;
