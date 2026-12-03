import {useState} from 'react'
import './App.css'
import randomize, {mutationsByClass} from "./dc_randomizer.js"
import {
  Box,
  Button, Checkbox, Collapse, Container,
  Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle,
  Divider,
  FormControl,
  IconButton,
  FormControlLabel, FormGroup,
  List,
  ListItem, ListItemButton, ListItemIcon, ListItemText, ListSubheader,
  Radio,
  RadioGroup, Stack,
  Snackbar,
  Switch,
  Tooltip
} from "@mui/material"
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined'

const BossStemCellsSelection = ({bsc, setBSC}) => {
  const updateBossStemCells = (num) => {
    let newBSC = JSON.parse(JSON.stringify(bsc))
    newBSC[num] = !newBSC[num]
    setBSC(newBSC)
  }

  return <div>
      Boss Stem Cells
      <FormGroup>
        <Box>
          <Button onClick={() => setBSC([true, true, true, true, true, true])}>All</Button>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(0)} checked={bsc[0]} style={{"color": "#9ca3af"}}  />} label="0"/>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(1)} checked={bsc[1]} style={{"color": "#9ca3af"}} />} label="1"/>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(2)} checked={bsc[2]} style={{"color": "#9ca3af"}} />} label="2"/>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(3)} checked={bsc[3]} style={{"color": "#9ca3af"}} />} label="3"/>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(4)} checked={bsc[4]} style={{"color": "#9ca3af"}} />} label="4"/>
          <FormControlLabel control={<Checkbox onChange={() => updateBossStemCells(5)} checked={bsc[5]} style={{"color": "#9ca3af"}} />} label="5"/>
          <Button onClick={() => setBSC([false, false, false, false, false, false])}>Clear</Button>
        </Box>
      </FormGroup>
    </div>
}

const StartingTubeSelection = ({randomTube, setRandomTube}) => {
  return <div>
    Random Starting Tube? <Switch type="checkbox" checked={randomTube} onChange={() => setRandomTube(!randomTube)}/>
  </div>
}

const ClassSelection = ({gameClasses, setGameClasses}) => {
  const updateGameClassSelection = (num) => {
    let newGameClasses = JSON.parse(JSON.stringify(gameClasses))
    newGameClasses[num] = !newGameClasses[num]
    setGameClasses(newGameClasses)
  }

  return <div>
    Class
    <br/>
    <FormGroup>
      <Box>
        <Button onClick={() => setGameClasses([true, true, true])}>All</Button>
        <FormControlLabel control={<Checkbox onChange={() => updateGameClassSelection(0)} checked={gameClasses[0]} style={{"color": "#9ca3af"}}  />} label="Brutality"/>
        <FormControlLabel control={<Checkbox onChange={() => updateGameClassSelection(1)} checked={gameClasses[1]} style={{"color": "#9ca3af"}} />} label="Tactics"/>
        <FormControlLabel control={<Checkbox onChange={() => updateGameClassSelection(2)} checked={gameClasses[2]} style={{"color": "#9ca3af"}} />} label="Survival"/>
        <Button onClick={() => setGameClasses([false, false, false])}>Clear</Button>
      </Box>
    </FormGroup>
  </div>
}

const BankSelection = ({visitBank, setVisitBank}) => {
  return <div>
    Visit Bank?
    <br/>
    <FormControl>
    <RadioGroup
      row
      value={visitBank}
      onChange={(e) => setVisitBank(e.target.value)}
      name="bank-radio-group"
    >
      <FormControlLabel value="Never" control={<Radio />} label="Never" />
      <FormControlLabel value="Always" control={<Radio />} label="Always" />
      <FormControlLabel value="Random" control={<Radio />} label="Random" />
    </RadioGroup>
    </FormControl>
  </div>
}

const SidePathsSelection = ({visitSidePaths, setVisitSidePaths}) => {
  return <div>
    Side Paths (Prison Depths/Corrupted Prison)?
    <br/>
    <FormControl>
    <RadioGroup
      row
      aria-labelledby={`class-label`}
      value={visitSidePaths}
      onChange={(e) => setVisitSidePaths(e.target.value)}
      defaultValue="Always"
      name="radio-buttons-group"
    >
      <FormControlLabel value="Never" control={<Radio />} label="Never" />
      <FormControlLabel value="Always" control={<Radio />} label="Always" />
      <FormControlLabel value="Random" control={<Radio />} label="Random" />
    </RadioGroup>
    </FormControl>
  </div>
}

const MutationsSelection = ({mutations, setMutations, randomizeMutations, setRandomizeMutations, randomizeClassMutations, setRandomizedClassMutations}) => {
  const brutalityMutations = mutationsByClass.Brutality
  const tacticsMutations = mutationsByClass.Tactics
  const survivalMutations = mutationsByClass.Survival
  const generalMutations = mutationsByClass.General

  const [listOpen, setListOpen] = useState(false)

  const handleToggle = (value) => {
    if (!mutations.includes(value)) {
      setMutations([...mutations, value])
    } else {
      setMutations(mutations.filter((mutation) => mutation !== value))
    }
  }

  const toggleCategory = (categoryMutations) => {
    const allSelected = categoryMutations.every((m) => mutations.includes(m))
    if (allSelected) {
      setMutations(mutations.filter((m) => !categoryMutations.includes(m)))
    } else {
      setMutations([...mutations, ...categoryMutations.filter((m) => !mutations.includes(m))])
    }
  }

  const renderCategoryCheckbox = (categoryMutations) => <Checkbox
    style={{"color": "#9ca3af"}}
    checked={categoryMutations.every((m) => mutations.includes(m))}
    onChange={() => toggleCategory(categoryMutations)}
  />

  return <Box sx={{ width: '100%' }}>
  Randomize Mutations? <Switch checked={randomizeMutations} onChange={() => setRandomizeMutations(!randomizeMutations)}>Randomize?</Switch>
    { randomizeMutations &&
      <div>
        Only Use Chosen Class Mutations? <Switch checked={randomizeClassMutations} onChange={() => setRandomizedClassMutations(!randomizeClassMutations)} />
        <br/>
        <Button
          onClick={() => setListOpen(!listOpen)}
          endIcon={listOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          aria-expanded={listOpen}
        >
          {listOpen ? 'Hide' : 'Show'} Mutations ({mutations.length} selected)
        </Button>
  <Collapse in={listOpen}>
  <List
    disablePadding
    sx={{ width: '100%', maxHeight: 400, overflow: 'auto', mt: 3 }}
  >
    <ListSubheader sx={{ bgcolor: 'var(--bg)', color: 'var(--text-h)', border: 1, borderColor: 'background.paper' }}>Brutality {renderCategoryCheckbox(brutalityMutations)}</ListSubheader>
    {brutalityMutations.map((value) => {
      const labelId = `checkbox-list-label-${value}`
      const isChecked = mutations.includes(value)
      const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

      return (
        <ListItem
          key={value}
          disablePadding
        >
          <ListItemButton
            role="checkbox"
            aria-checked={isChecked}
            aria-labelledby={labelId}
            onClick={() => handleToggle(value)}
            dense
          >
            <ListItemIcon>
              <SelectionIcon
                sx={{
                  color: isChecked ? 'primary.main' : 'text.secondary',
                  padding: '9px',
                  marginLeft: '-12px',
                  boxSizing: 'content-box',
                }}
              />
            </ListItemIcon>
            <ListItemText id={labelId} primary={value} />
          </ListItemButton>
        </ListItem>
      )
    })}
    <ListSubheader sx={{ bgcolor: 'var(--bg)', color: 'var(--text-h)', border: 1, borderColor: 'background.paper' }}>Tactics {renderCategoryCheckbox(tacticsMutations)}</ListSubheader>
    {tacticsMutations.map((value) => {
      const labelId = `checkbox-list-label-${value}`
      const isChecked = mutations.includes(value)
      const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

      return (
        <ListItem
          key={value}
          disablePadding
        >
          <ListItemButton
            role="checkbox"
            aria-checked={isChecked}
            aria-labelledby={labelId}
            onClick={() => handleToggle(value)}
            dense
          >
            <ListItemIcon>
              <SelectionIcon
                sx={{
                  color: isChecked ? 'primary.main' : 'text.secondary',
                  padding: '9px',
                  marginLeft: '-12px',
                  boxSizing: 'content-box',
                }}
              />
            </ListItemIcon>
            <ListItemText id={labelId} primary={value} />
          </ListItemButton>
        </ListItem>
      )
    })}
    <ListSubheader sx={{ bgcolor: 'var(--bg)', color: 'var(--text-h)', border: 1, borderColor: 'background.paper' }}>Survival {renderCategoryCheckbox(survivalMutations)}</ListSubheader>
    {survivalMutations.map((value) => {
      const labelId = `checkbox-list-label-${value}`
      const isChecked = mutations.includes(value)
      const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

      return (
        <ListItem
          key={value}
          disablePadding
        >
          <ListItemButton
            role="checkbox"
            aria-checked={isChecked}
            aria-labelledby={labelId}
            onClick={() => handleToggle(value)}
            dense
          >
            <ListItemIcon>
              <SelectionIcon
                sx={{
                  color: isChecked ? 'primary.main' : 'text.secondary',
                  padding: '9px',
                  marginLeft: '-12px',
                  boxSizing: 'content-box',
                }}
              />
            </ListItemIcon>
            <ListItemText id={labelId} primary={value} />
          </ListItemButton>
        </ListItem>
      )
    })}
    <ListSubheader sx={{ bgcolor: 'var(--bg)', color: 'var(--text-h)', border: 1, borderColor: 'background.paper' }}>General {renderCategoryCheckbox(generalMutations)}</ListSubheader>
    {generalMutations.map((value) => {
      const labelId = `checkbox-list-label-${value}`
      const isChecked = mutations.includes(value)
      const SelectionIcon = isChecked ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

      return (
        <ListItem
          key={value}
          disablePadding
        >
          <ListItemButton
            role="checkbox"
            aria-checked={isChecked}
            aria-labelledby={labelId}
            onClick={() => handleToggle(value)}
            dense
          >
            <ListItemIcon>
              <SelectionIcon
                sx={{
                  color: isChecked ? 'primary.main' : 'text.secondary',
                  padding: '9px',
                  marginLeft: '-12px',
                  boxSizing: 'content-box',
                }}
              />
            </ListItemIcon>
            <ListItemText id={labelId} primary={value} />
          </ListItemButton>
        </ListItem>
      )
    })}
  </List>
  </Collapse>
      </div>
    }
  </Box>
}

const SETTINGS_COOKIE = 'kylemcclendon_dcRandomizerSettings'

const loadSettings = () => {
  try {
    const entry = document.cookie.split('; ').find((c) => c.startsWith(`${SETTINGS_COOKIE}=`))
    if (!entry) return {}
    const parsed = JSON.parse(decodeURIComponent(entry.slice(SETTINGS_COOKIE.length + 1)))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const saveSettings = (settings) => {
  const value = encodeURIComponent(JSON.stringify(settings))
  document.cookie = `${SETTINGS_COOKIE}=${value}; max-age=${60 * 60 * 24 * 365}; path=/; SameSite=Lax`
}

const clearSettings = () => {
  document.cookie = `${SETTINGS_COOKIE}=; max-age=0; path=/; SameSite=Lax`
}

const allMutations = () => [
  ...mutationsByClass.Brutality,
  ...mutationsByClass.Tactics,
  ...mutationsByClass.Survival,
  ...mutationsByClass.General,
]

function App() {
  const [saved] = useState(loadSettings)
  const [bsc, setBSC] = useState(saved.bsc ?? [true, true, true, true, true, true])
  const [randomTube, setRandomTube] = useState(saved.randomTube ?? true)
  const [gameClasses, setGameClasses] = useState(saved.gameClasses ?? [true, true, true])
  const [visitBank, setVisitBank] = useState(saved.visitBank ?? 'Random')
  const [visitSidePaths, setVisitSidePaths] = useState(saved.visitSidePaths ?? 'Always')
  const [randomizedDetails, setRandomizedDetails] = useState(null)
  const [randomizeMutations, setRandomizeMutations] = useState(saved.randomizeMutations ?? true)
  const [mutations, setMutations] = useState(saved.mutations ?? allMutations)
  const [randomizeClassMutations, setRandomizedClassMutations] = useState(saved.randomizeClassMutations ?? false)
  const [snackbar, setSnackbar] = useState({open: false, message: '', key: 0})
  const [infoOpen, setInfoOpen] = useState(false)
  const showMessage = (message) => setSnackbar((prev) => ({open: true, message, key: prev.key + 1}))

  const handleSave = () => {
    saveSettings({
      bsc,
      randomTube,
      gameClasses,
      visitBank,
      visitSidePaths,
      randomizeMutations,
      mutations,
      randomizeClassMutations,
    })
    showMessage('Settings saved!')
  }

  const handleLoad = () => {
    const s = loadSettings()
    if (Object.keys(s).length === 0) {
      showMessage('No saved settings found')
      return
    }
    if (s.bsc !== undefined) setBSC(s.bsc)
    if (s.randomTube !== undefined) setRandomTube(s.randomTube)
    if (s.gameClasses !== undefined) setGameClasses(s.gameClasses)
    if (s.visitBank !== undefined) setVisitBank(s.visitBank)
    if (s.visitSidePaths !== undefined) setVisitSidePaths(s.visitSidePaths)
    if (s.randomizeMutations !== undefined) setRandomizeMutations(s.randomizeMutations)
    if (s.mutations !== undefined) setMutations(s.mutations)
    if (s.randomizeClassMutations !== undefined) setRandomizedClassMutations(s.randomizeClassMutations)
    showMessage('Settings loaded!')
  }

  const handleDelete = () => {
    clearSettings()
    showMessage('Saved settings deleted')
  }

  const runRandomizer = () => {
    const randomizerData = randomize({
        randomTube,
        gameClasses,
        bSC: bsc,
        visitBank,
        visitSidePaths,
        randomizeMutations,
        mutations,
        classMutationsOnly: randomizeClassMutations,
      })
    setRandomizedDetails(randomizerData)
  }

  return (
    <Container style={{padding:'24px'}}>
      <Snackbar
        key={snackbar.key}
        open={snackbar.open}
        message={snackbar.message}
        autoHideDuration={2000}
        onClose={(_, reason) => reason !== 'clickaway' && setSnackbar((prev) => ({...prev, open: false}))}
        anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}
      />
      <Dialog
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        maxWidth="xs"
        slotProps={{paper: {sx: {bgcolor: '#1f2028', color: 'grey.100', backgroundImage: 'none'}}}}
      >
        <DialogTitle>About Save/Load</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{color: 'grey.300'}}>
            Save stores a cookie in your browser containing your randomizer choices, and Load restores them from it.
            No personal or tracking information is stored. Click the{' '}
            <DeleteOutlineIcon fontSize="small" aria-label="trash" sx={{verticalAlign: 'text-bottom'}} />
            {' '}icon next to Load to remove the cookie.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInfoOpen(false)} sx={{color: 'grey.100'}}>Close</Button>
        </DialogActions>
      </Dialog>
      <Box sx={{position: 'fixed', top: 16, right: 16, zIndex: 1100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
        <Box sx={{display: 'flex', gap: 1, alignItems: 'center'}}>
          <Tooltip title="About Save/Load">
            <IconButton size="small" sx={{color: "grey.400"}} aria-label="About Save/Load" onClick={() => setInfoOpen(true)}>
              <InfoOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Button variant="outlined" size="small" onClick={handleSave}>Save</Button>
          <Button variant="outlined" size="small" onClick={handleLoad}>Load</Button>
          <Tooltip title="Delete saved settings">
            <IconButton size="small" sx={{color: "grey.400"}} aria-label="Delete saved settings" onClick={handleDelete}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      <Stack spacing={2} sx={{mt: 7}}>
        <>
          <BossStemCellsSelection bsc={bsc} setBSC={setBSC} />
          <ClassSelection gameClasses={gameClasses} setGameClasses={setGameClasses} />
          <StartingTubeSelection randomTube={randomTube} setRandomTube={setRandomTube} />
          <BankSelection visitBank={visitBank} setVisitBank={setVisitBank} />
          <SidePathsSelection visitSidePaths={visitSidePaths} setVisitSidePaths={setVisitSidePaths} />
          <MutationsSelection
            mutations={mutations}
            setMutations={setMutations}
            randomizeMutations={randomizeMutations}
            setRandomizeMutations={setRandomizeMutations}
            randomizeClassMutations={randomizeClassMutations}
            setRandomizedClassMutations={setRandomizedClassMutations}
          />
        </>
        <Box sx={{display: 'flex', justifyContent: 'center'}}>
          <Button variant="outlined" onClick={runRandomizer}>Randomize</Button>
        </Box>
      </Stack>
      <Divider />
      { randomizedDetails && <Stack style={{padding: '24px'}} spacing={2}>
        <div>Boss Stem Cell: {randomizedDetails.bossStemCell}</div>
        <div>Starting Item Tube: {randomizedDetails.tube}</div>
        <div>Class: {randomizedDetails.gameClass}</div>
        { randomizedDetails.mutations && <div>
          Mutations: {randomizedDetails.mutations.length > 0 ? randomizedDetails.mutations.join(', ') : 'None available'}
        </div> }
        <div>
          Path{randomizedDetails.mustVisitBank ? ' (Must Visit Bank!)' : ''}:<br/>
          <hr/>
          <Box sx={{display: 'flex', justifyContent: 'center'}}>
            <List component="ol" sx={{ listStyleType: 'decimal', pl: 8}}>
              {randomizedDetails.path.map((biome) => <ListItem sx={{  justifyContent: 'center', alignItems: 'left', display: 'list-item' }} key={biome}>{biome}</ListItem>)}
            </List>
          </Box>
        </div>
      </Stack>
      }
    </Container>
  )
}

export default App
